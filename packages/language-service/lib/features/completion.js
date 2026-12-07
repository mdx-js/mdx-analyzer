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
 * @param {TextDocument} document
 *   The document for which to create completion items.
 * @param {DocumentHeadings} headings
 *   The headings to provide completion items for.
 * @param {Range} range
 *   The range that should be replaced with the completion items.
 * @returns {CompletionItem[]}
 *   Completion items for all headings.
 */
function fromHeadings(document, headings, range) {
  return Array.from(
    headings.result,
    ([slug, heading]) =>
      /** @satisfies {CompletionItem} */ ({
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
  )
}

/**
 * Provide LSP completion for a text document.
 *
 * @param {TextDocument} document
 *   The text document to provide completions for.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @param {Position} position
 *   The LSP position of the cursor.
 * @returns {CompletionItem[]}
 *   LSP completion items at the cursor.
 */
export function provideCompletion(document, events, position) {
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
    return fromHeadings(document, headings, toRange(destinationString))
  }

  if (resourceMarkerOpen) {
    return fromHeadings(document, headings, {
      start: toPosition(resourceMarkerOpen.end),
      end: toPosition(resourceMarkerOpen.end)
    })
  }

  return []
}
