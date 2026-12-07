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
 * @param {TextDocument} document
 * @param {DocumentHeadings} headings
 * @param {Range} range
 * @returns {CompletionItem[]}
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
 * @param {TextDocument} document
 * @param {Event[]} events
 * @param {Position} position
 * @returns {CompletionItem[]}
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
