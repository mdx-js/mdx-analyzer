/**
 * @import {Event, Token, TokenType} from 'micromark-util-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 * @import {
 *   Position,
 *   Range,
 *   TextEdit,
 *   WorkspaceEdit
 * } from 'vscode-languageserver-types'
 */

import {nonNull} from './misc.js'
import {arePositionsEqual, contains, tokenInRange, toRange} from './position.js'

/**
 * Toggle markdown syntax at a given position.
 *
 * This toggles the syntax for a word.
 *
 * @param {TextDocument} document
 *   The text document.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @param {Position} position
 *   The position to toggle at.
 * @param {string} insert
 *   The syntax token to insert.
 * @param {TokenType} tokenType
 *   The token type to remove.
 * @returns {TextEdit[]}
 *   An array of text edit instructions to apply.
 */
function togglePosition(document, events, position, insert, tokenType) {
  /** @type {Token | undefined} */
  let startSequence

  for (const [index, [event, token]] of events.entries()) {
    if (!contains(token, position)) {
      continue
    }

    if (token.type === tokenType) {
      if (event === 'enter') {
        startSequence = events[index + 1][1]
      } else {
        return [
          {
            newText: '',
            range: toRange(nonNull(startSequence))
          },
          {
            newText: '',
            range: toRange(events[index - 1][1])
          }
        ]
      }

      continue
    }

    if (!startSequence && token.type === 'data') {
      const text = document.getText(toRange(token))
      const cursorOffset = document.offsetAt(position)
      for (const match of text.matchAll(/\b\w+\b/g)) {
        const startOffset = token.start.offset + match.index
        const endOffset = startOffset + match[0].length
        if (startOffset <= cursorOffset && cursorOffset <= endOffset) {
          const startPosition = document.positionAt(startOffset)
          const endPosition = document.positionAt(endOffset)
          return [
            {
              newText: insert,
              range: {start: startPosition, end: startPosition}
            },
            {
              newText: insert,
              range: {start: endPosition, end: endPosition}
            }
          ]
        }
      }

      break
    }
  }

  return []
}

/**
 * Toggle markdown syntax at a wider range.
 *
 * This either removes all matching syntax tokens, or inserts them at the range
 * start and edn.
 *
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @param {Range} range
 *   The range to toggle at.
 * @param {string} insert
 *   The syntax token to insert.
 * @param {TokenType} tokenType
 *   The token type to remove.
 * @returns {TextEdit[]}
 *   An array of text edit instructions to apply.
 */
function toggleRange(events, range, insert, tokenType) {
  /** @type {[Token, Token] | undefined} */
  let currentFormatting

  /** @type {TextEdit[]} */
  const edits = [
    {newText: insert, range: {start: range.start, end: range.start}}
  ]

  for (const [index, [event, token]] of events.entries()) {
    if (event === 'enter') {
      if (token.type === tokenType) {
        if (contains(token, range.start)) {
          currentFormatting = [token, events[index + 1][1]]
        }
        continue
      }

      if (token.type === `${tokenType}Sequence`) {
        if (tokenInRange(token, range)) {
          edits.push({newText: '', range: toRange(token)})
        }
        continue
      }
    }

    if (token.type === tokenType) {
      if (!currentFormatting) {
        continue
      }

      const endSequence = events[index - 1][1]
      if (contains(endSequence, range.end)) {
        return [
          {
            newText: '',
            range: toRange(currentFormatting[1])
          },
          {
            newText: '',
            range: toRange(endSequence)
          }
        ]
      }

      currentFormatting = undefined
    }
  }

  edits.push({newText: insert, range: {start: range.end, end: range.end}})

  return edits
}

/**
 * @param {TextDocument} document
 *   The text document.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @param {Range} range
 *   The range to toggle at.
 * @param {string} insert
 *   The syntax token to insert.
 * @param {TokenType} tokenType
 *   The token type to remove.
 * @returns {WorkspaceEdit}
 *   The LSP workspace edit that can be applied to trigger the toggle.
 */
export function toggleSyntax(document, events, range, insert, tokenType) {
  const edits = arePositionsEqual(range.start, range.end)
    ? togglePosition(document, events, range.start, insert, tokenType)
    : toggleRange(events, range, insert, tokenType)

  return {
    changes: {
      [document.uri]: edits
    }
  }
}
