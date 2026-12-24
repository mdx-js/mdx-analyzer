/**
 * @import {Event, Token} from 'micromark-util-types'
 * @import {FoldingRange} from 'vscode-languageserver-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 */

import {isLineEnding} from '../util/micromark.js'
import {findLast, nonNull} from '../util/misc.js'
import {toRange} from '../util/position.js'

/**
 * Provide LSP folding ranges for a text document.
 *
 * @param {TextDocument} document
 *   The text document to provide folding ranges for.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @returns {FoldingRange[]}
 *   LSP folding ranges for the entire document.
 */
export function provideFoldingRanges(document, events) {
  /** @type {FoldingRange[]} */
  const foldingRanges = []
  let tokenNesting = 0

  /** @type {Token[]} */
  const headings = []

  /**
   * @param {number} index
   *   The index of the current token in the event stream.
   * @param {number} headingDepth
   *   The depth of the section heading to fold.
   */
  const foldSection = (index, headingDepth) => {
    const previousEvent = findLast(
      events,
      ([, prev]) => !isLineEnding(prev),
      index
    )

    if (previousEvent) {
      for (
        let current = headings.length - 1;
        current >= headingDepth;
        current -= 1
      ) {
        foldingRanges.push({
          startLine: headings[current].end.line - 1,
          endLine: previousEvent[1].end.line - 1
        })
      }
    }
  }

  for (const [index, [event, token]] of events.entries()) {
    if (event === 'enter') {
      tokenNesting += 1
    } else {
      tokenNesting -= 1
    }

    if (token.type === 'setextHeading') {
      if (event === 'exit') {
        continue
      }

      if (tokenNesting !== 1) {
        continue
      }

      const heading = document.getText(toRange(token))
      const headingDepth = heading.endsWith('===') ? 1 : 2

      foldSection(index - 1, headingDepth)
      headings.splice(headingDepth, Infinity, token)
    }

    if (token.type === 'atxHeading') {
      if (event === 'exit') {
        continue
      }

      if (tokenNesting !== 1) {
        continue
      }

      const heading = document.getText(toRange(token))
      const headingDepth = nonNull(heading.match(/^#{0,6}/))[0].length - 1

      foldSection(index - 1, headingDepth)
      headings.splice(headingDepth, Infinity, token)
    }

    if (
      (token.type === 'blockQuote' ||
        token.type === 'codeFenced' ||
        token.type === 'directiveContainer' ||
        token.type === 'listOrdered' ||
        token.type === 'listUnordered') &&
      event === 'enter'
    ) {
      foldingRanges.push({
        startLine: token.start.line - 1,
        endLine: token.end.line - 1
      })
    }
  }

  foldSection(events.length - 1, 0)

  return foldingRanges
}
