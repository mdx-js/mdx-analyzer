import {nonNull} from './misc.js'
import {arePositionsEqual, contains, tokenInRange, toRange} from './position.js'

/**
 * @import {Event, Token, TokenType} from 'micromark-util-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 * @import {Position, Range, TextEdit, WorkspaceEdit} from 'vscode-languageserver-types'
 */

/**
 * @param {TextDocument} document
 * @param {Event[]} events
 * @param {Position} position
 * @param {string} insert
 * @param {TokenType} tokenType
 * @returns {TextEdit[]}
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
 * @param {TextDocument} document
 * @param {Event[]} events
 * @param {Range} range
 * @param {string} insert
 * @param {TokenType} tokenType
 * @param {TokenType} contentTokenType
 * @returns {TextEdit[]}
 */
function toggleRange(
  document,
  events,
  range,
  insert,
  tokenType,
  contentTokenType
) {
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
 * @param {Event[]} events
 * @param {Range} range
 * @param {string} insert
 * @param {TokenType} tokenType
 * @param {TokenType} [contentTokenType]
 * @returns {WorkspaceEdit}
 */
export function toggleSyntax(
  document,
  events,
  range,
  insert,
  tokenType,
  contentTokenType = 'data'
) {
  const edits = arePositionsEqual(range.start, range.end)
    ? togglePosition(document, events, range.start, insert, tokenType)
    : toggleRange(document, events, range, insert, tokenType, contentTokenType)

  return {
    changes: {
      [document.uri]: edits
    }
  }
}
