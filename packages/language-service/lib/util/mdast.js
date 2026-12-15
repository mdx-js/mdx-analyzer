/**
 * @import {RootContent} from 'mdast'
 * @import {MarkupContent} from 'vscode-languageserver-types'
 */

import {toMarkdown} from 'mdast-util-to-markdown'

/**
 * Turn mdast nodes into LSP markup content.
 *
 * @param {RootContent[]} nodes
 *   The mdast nodes to turn into LSP markup.
 * @returns {MarkupContent}
 *   The mdast as LSP markup.
 */
export function toMarkup(...nodes) {
  return {
    kind: 'markdown',
    value: toMarkdown({type: 'root', children: nodes})
  }
}
