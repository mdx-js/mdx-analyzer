/**
 * @import {Range} from 'vscode-languageserver-types'
 */

import {TextDocument} from 'vscode-languageserver-textdocument'

/**
 * @typedef ToggleTestCase
 * @property {string} input
 * @property {string} expected
 * @property {Range} range
 */

/**
 * @param {string} uri
 * @param {string[]} lines
 * @returns {TextDocument}
 */
export function create(uri, lines) {
  return TextDocument.create(uri, 'mdx', 1, lines.join('\n'))
}

/**
 * @param {number} line
 * @param {number} character
 * @returns {Range}
 */
export function emptyRange(line, character) {
  return {start: {line, character}, end: {line, character}}
}
