/**
 * @import {Event} from 'micromark-util-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 * @import {Range, WorkspaceEdit} from 'vscode-languageserver-types'
 */

import {toggleSyntax} from '../util/syntax-toggle.js'

/**
 * @param {TextDocument} document
 * @param {Event[]} events
 * @param {Range} range
 * @returns {WorkspaceEdit}
 */
export function toggleDelete(document, events, range) {
  return toggleSyntax(
    document,
    events,
    range,
    '~~',
    'strikethrough',
    'codeTextData'
  )
}
