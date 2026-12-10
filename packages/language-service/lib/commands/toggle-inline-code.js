/**
 * @import {Event} from 'micromark-util-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 * @import {Range, WorkspaceEdit} from 'vscode-languageserver-types'
 */

import {toggleSyntax} from '../util/syntax-toggle.js'

/**
 * Toggle markdown `inline code` syntax at a given range.
 *
 * @param {TextDocument} document
 *   The text document.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @param {Range} range
 *   The range to toggle at.
 * @returns {WorkspaceEdit}
 *   The LSP workspace edit that can be applied to trigger the toggle.
 */
export function toggleInlineCode(document, events, range) {
  return toggleSyntax(document, events, range, '`', 'codeText')
}
