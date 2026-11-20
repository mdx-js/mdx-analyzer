/**
 * @import {Token} from 'micromark-util-types';
 * @import {Position, Range} from 'vscode-languageserver';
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
 * @returns {Range}
 */
export function toRange(token) {
  const {end, start} = token

  return {
    start: {
      line: start.line - 1,
      character: start.column - 1
    },
    end: {
      line: end.line - 1,
      character: end.column - 1
    }
  }
}
