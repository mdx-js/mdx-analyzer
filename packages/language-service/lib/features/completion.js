/**
 * @import {Event, Token} from 'micromark-util-types'
 * @import {
 *   CompletionItem,
 *   CompletionItemKind,
 *   Position,
 *   Range
 * } from 'vscode-languageserver-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 * @import {DocumentHeadings} from '../util/context.js'
 * @import {LanguageServiceContext, Promisable} from '../util/types.js'
 */
import {
  createDocumentDefinitions,
  createDocumentHeadings
} from '../util/context.js'
import {toMarkup} from '../util/mdast.js'
import {contains, toPosition, toRange} from '../util/position.js'

/**
 * @param {LanguageServiceContext} context
 *   Language service context.
 * @param {string} text
 *   The original text of the link to complete.
 * @param {TextDocument} document
 *   The text document to get completions for.
 * @param {Range} range
 *   The range of the text to complete.
 * @returns {Promise<CompletionItem[]>}
 *   A list of completion items for directory members.
 */
async function getDirectoryCompletions(context, text, document, range) {
  const path = text.slice(0, text.lastIndexOf('/')) || '.'
  const files = await context.readDirectory(String(new URL(path, document.uri)))

  return files.map((file) => {
    const name = file.isDirectory ? `${file.name}/` : file.name
    const fullPath = `${path}/${name}`

    /** @type {CompletionItem} */
    return {
      label: fullPath,
      kind: file.isDirectory
        ? /** @satisfies {typeof CompletionItemKind.Folder} */ (19)
        : /** @satisfies {typeof CompletionItemKind.File} */ (17),
      documentation: toMarkup({
        type: 'paragraph',
        children: [
          {type: 'text', value: 'Link to '},
          file.isDirectory
            ? {type: 'text', value: fullPath}
            : {
                type: 'link',
                url: String(new URL(fullPath, document.uri)),
                children: [{type: 'inlineCode', value: fullPath}]
              },
          {type: 'text', value: '.'}
        ]
      }),
      textEdit: {
        newText: fullPath,
        range
      }
    }
  })
}

/**
 * Collect completions for headings or IDs in an external document.
 *
 * @param {LanguageServiceContext} context
 *   Language service context.
 * @param {TextDocument} document
 *   The other document, from which to collect completions.
 * @param {string} path
 *   The path in the original document.
 * @param {Range} range
 *   The range in the original document.
 * @returns {CompletionItem[]}
 *   A list of completion items based on an external document.
 */
function getExternalDocumentCompletions(context, document, path, range) {
  const events = context.parseDocument(document)

  if (!events) {
    return Array.from(
      document.getText().matchAll(/\bid\s*=\s*("\w+"|'\w+')/g),
      (match) => {
        const id = match[1].slice(1, -1)
        const newText = `${path}#${id}`

        /** @type {CompletionItem} */
        return {
          label: newText,
          kind: /** @satisfies {typeof CompletionItemKind.Reference} */ (18),
          textEdit: {
            newText,
            range
          }
        }
      }
    )
  }

  const headings = createDocumentHeadings(document)
  for (const [event, token] of events) {
    headings.collect(event, token)
  }

  return Array.from(headings.result, ([key, heading]) => {
    const newText = `${path}#${key}`

    /** @type {CompletionItem} */
    return {
      label: newText,
      kind: /** @satisfies {typeof CompletionItemKind.Reference} */ (18),
      documentation: toMarkup({
        type: 'code',
        lang: 'markdown',
        value: document.getText(toRange(heading.heading))
      }),
      textEdit: {
        newText,
        range
      }
    }
  })
}

/**
 * Convert document headings to completion items at a given range.
 *
 * @param {LanguageServiceContext} context
 *   Language service context.
 * @param {TextDocument} document
 *   The document for which to create completion items.
 * @param {DocumentHeadings} headings
 *   The headings to provide completion items for.
 * @param {Range} range
 *   The range that should be replaced with the completion items.
 * @returns {Promise<CompletionItem[]>}
 *   Completion items for all headings.
 */
async function fromFilesAndHeadings(context, document, headings, range) {
  /** @type {CompletionItem[]} */
  const result = []

  for (const [slug, heading] of headings.result) {
    result.push({
      label: `#${slug}`,
      kind: /** @satisfies {typeof CompletionItemKind.Reference} */ (18),
      documentation: toMarkup({
        type: 'code',
        lang: 'markdown',
        value: document.getText(toRange(heading.heading))
      }),
      textEdit: {
        newText: `#${slug}`,
        range
      }
    })
  }

  const text = document.getText(range)
  const hashIndex = text.indexOf('#')

  if (hashIndex === 0) {
    return result
  }

  if (hashIndex === -1) {
    return [
      ...result,
      ...(await getDirectoryCompletions(context, text, document, range))
    ]
  }

  const path = text.slice(0, hashIndex)
  const otherDocument = await context.readFile(
    String(new URL(path, document.uri))
  )
  if (!otherDocument) {
    return result
  }

  return [
    ...result,
    ...getExternalDocumentCompletions(context, otherDocument, path, range)
  ]
}

/**
 * Provide LSP completion for a text document.
 *
 * @param {LanguageServiceContext} context
 *   Language service context.
 * @param {TextDocument} document
 *   The text document to provide completions for.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @param {Position} position
 *   The LSP position of the cursor.
 * @returns {Promise<CompletionItem[]>}
 *   LSP completion items at the cursor.
 */
export function provideCompletion(context, document, events, position) {
  const headings = createDocumentHeadings(document)
  const definitions = createDocumentDefinitions(document)

  /** @type {Token | undefined} */
  let resourceMarkerOpen

  /** @type {Token | undefined} */
  let destinationString

  for (const [index, [event, token]] of events.entries()) {
    headings.collect(event, token)
    definitions.collect(event, token)

    if (event === 'exit') {
      continue
    }

    if (
      token.type === 'resourceDestinationString' ||
      token.type === 'definitionDestinationString'
    ) {
      if (contains(token, position)) {
        destinationString = token
      }
      continue
    }

    if (token.type === 'resource') {
      if (contains(token, position)) {
        resourceMarkerOpen = events[index + 1][1]
      }
      continue
    }
  }

  if (destinationString) {
    return fromFilesAndHeadings(
      context,
      document,
      headings,
      toRange(destinationString)
    )
  }

  if (resourceMarkerOpen) {
    return fromFilesAndHeadings(context, document, headings, {
      start: toPosition(resourceMarkerOpen.end),
      end: toPosition(resourceMarkerOpen.end)
    })
  }

  return Promise.resolve([])
}
