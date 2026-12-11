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
 * @import {Promisable} from '../util/types.js'
 * @import {MdxLanguageServiceOptions} from '../index.js'
 */
import {
  createDocumentDefinitions,
  createDocumentHeadings
} from '../util/context.js'
import {toMarkup} from '../util/mdast.js'
import {contains, toPosition, toRange} from '../util/position.js'

/**
 * Convert document headings to completion items at a given range.
 *
 * @param {MdxLanguageServiceOptions} options
 *   Language service options.
 * @param {TextDocument} document
 *   The document for which to create completion items.
 * @param {DocumentHeadings} headings
 *   The headings to provide completion items for.
 * @param {Range} range
 *   The range that should be replaced with the completion items.
 * @returns {Promise<CompletionItem[]>}
 *   Completion items for all headings.
 */
async function fromFilesAndHeadings(options, document, headings, range) {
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
  if (!text.startsWith('#')) {
    const path = text.slice(0, text.lastIndexOf('/')) || '.'
    const files = await options.readDirectory(
      String(new URL(path, document.uri))
    )
    for (const file of files) {
      const name = file.isDirectory ? `${file.name}/` : file.name
      const fullPath = `${path}/${name}`

      result.push({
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
      })
    }
  }

  return result
}

/**
 * Provide LSP completion for a text document.
 *
 * @param {MdxLanguageServiceOptions} options
 *   Language service options.
 * @param {TextDocument} document
 *   The text document to provide completions for.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @param {Position} position
 *   The LSP position of the cursor.
 * @returns {Promise<CompletionItem[]>}
 *   LSP completion items at the cursor.
 */
export function provideCompletion(options, document, events, position) {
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
      options,
      document,
      headings,
      toRange(destinationString)
    )
  }

  if (resourceMarkerOpen) {
    return fromFilesAndHeadings(options, document, headings, {
      start: toPosition(resourceMarkerOpen.end),
      end: toPosition(resourceMarkerOpen.end)
    })
  }

  return Promise.resolve([])
}
