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
 * Create a text document from text lines.
 *
 * @param {string} uri
 *   The URI of the document.
 * @param {string[]} lines
 *   The lines, which will be joined using `\n`.
 * @returns {TextDocument}
 *   A text document with version 1.
 */
export function create(uri, lines) {
  return TextDocument.create(uri, 'mdx', 1, lines.join('\n'))
}

/**
 * Create an empty LSP range at a given position.
 *
 * @param {number} line
 *   The 0-based line number of the position.
 * @param {number} character
 *   The 0-based line number of the position.
 * @returns {Range}
 *   The empty LSP range.
 */
export function emptyRange(line, character) {
  return {start: {line, character}, end: {line, character}}
}
