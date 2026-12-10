/**
 * @import {Token, Point} from 'micromark-util-types';
 * @import {Position, Range} from 'vscode-languageserver-types';
 */

/**
 * Check if an LSP position is before a micromark token.
 *
 * @param {Token} token
 *   The token to check against.
 * @param {Position} position
 *   The position to check.
 * @returns {boolean}
 *   Whether or not the LSP token is before the micromark token.
 */
export function isBefore(token, position) {
  const {start} = token
  const line = position.line + 1
  const column = position.character + 1

  if (line < start.line) {
    return true
  }

  if (line > start.line) {
    return false
  }

  return column < start.column
}

/**
 * Check if an LSP position is after a micromark token.
 *
 * @param {Token} token
 *   The token to check against.
 * @param {Position} position
 *   The position to check.
 * @returns {boolean}
 *   Whether or not the LSP token is after the micromark token.
 */
export function isAfter(token, position) {
  const {end} = token
  const line = position.line + 1
  const column = position.character + 1

  if (line > end.line) {
    return true
  }

  if (line < end.line) {
    return false
  }

  return column > end.column
}

/**
 * Check whether the token fully contains an LSP position.
 *
 * @param {Token} token
 *   The micromark token for which to check if it contains the position.
 * @param {Position} position
 *   The LSP position for which to check if it’s in range of the token.
 * @returns {boolean}
 *   Whether or not the position is in range of the token.
 */
export function contains(token, position) {
  return !isBefore(token, position) && !isAfter(token, position)
}

/**
 * Check whether a token is inside the given LSP range.
 *
 * @param {Token} token
 *   The micromark token for which to check if it’s in range.
 * @param {Range} range
 *   The LSP range of which to check if the token is inside of it.
 * @returns {boolean}
 *   Whether or not the micromark token is in range of the LSP range.
 */
export function tokenInRange(token, range) {
  return !isAfter(token, range.start) && !isBefore(token, range.end)
}

/**
 * Transform a micromark point to an LSP position.
 *
 * @param {Point} point
 *   The micromark token to transform.
 * @returns {Position}
 *   The LSP position that matches the micromark point.
 */
export function toPosition(point) {
  return {
    line: point.line - 1,
    character: point.column - 1
  }
}

/**
 * Transform a micromark token range to an LSP range.
 *
 * @param {Token} token
 *   The token to transform.
 * @returns {Range}
 *   The LSP range that matches the token.
 */
export function toRange(token) {
  return {
    start: toPosition(token.start),
    end: toPosition(token.end)
  }
}

/**
 * Check if two positions are equal.
 *
 * @param {Position} a
 *   The first position.
 * @param {Position} b
 *   The other position.
 * @returns {boolean}
 *   Whether or not the positions are equal.
 */
export function arePositionsEqual(a, b) {
  return a.line === b.line && a.character === b.character
}
