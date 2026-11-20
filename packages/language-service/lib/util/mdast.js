/**
 * @import {RootContent} from 'mdast'
 * @import {MarkupContent} from 'vscode-languageserver-types'
 */

import {gfmToMarkdown} from 'mdast-util-gfm'
import {toMarkdown} from 'mdast-util-to-markdown'

/**
 * @param {RootContent[]} nodes
 * @returns {MarkupContent}
 */
export function toMarkup(...nodes) {
  return {
    kind: 'markdown',
    value: toMarkdown(
      {type: 'root', children: nodes},
      {extensions: [gfmToMarkdown()]}
    )
  }
}
