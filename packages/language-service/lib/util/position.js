/**
 * @import {Token, Point} from 'micromark-util-types';
 * @import {Position, Range} from 'vscode-languageserver-types';
 */

/**
 * @param {Token} token
 * @param {Position} position
 * @returns {boolean}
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
 * @param {Token} token
 * @param {Position} position
 * @returns {boolean}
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
 * @param {Token} token
 * @param {Position} position
 * @returns {boolean}
 */
export function contains(token, position) {
  return !isBefore(token, position) && !isAfter(token, position)
}

/**
 * @param {Token} token
 * @param {Range} range
 * @returns {boolean}
 */
export function tokenInRange(token, range) {
  return !isAfter(token, range.start) && !isBefore(token, range.end)
}

/**
 * @param {Point} point
 * @returns {Position}
 */
export function toPosition(point) {
  return {
    line: point.line - 1,
    character: point.column - 1
  }
}

/**
 * @param {Token} token
 * @returns {Range}
 */
export function toRange(token) {
  return {
    start: toPosition(token.start),
    end: toPosition(token.end)
  }
}

/**
 * @param {Position} a
 * @param {Position} b
 * @returns {boolean}
 */
export function arePositionsEqual(a, b) {
  return a.line === b.line && a.character === b.character
}
