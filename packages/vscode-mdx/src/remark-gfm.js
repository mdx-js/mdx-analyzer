/**
 * @import {Processor} from 'unified'
 */

// eslint-disable-next-line import-x/no-extraneous-dependencies
import {gfmAutolinkLiteral} from 'micromark-extension-gfm-autolink-literal'
// eslint-disable-next-line import-x/no-extraneous-dependencies
import {gfmFootnote} from 'micromark-extension-gfm-footnote'
// eslint-disable-next-line import-x/no-extraneous-dependencies
import {gfmStrikethrough} from 'micromark-extension-gfm-strikethrough'
// eslint-disable-next-line import-x/no-extraneous-dependencies
import {gfmTable} from 'micromark-extension-gfm-table'
// eslint-disable-next-line import-x/no-extraneous-dependencies
import {gfmTaskListItem} from 'micromark-extension-gfm-task-list-item'

/**
 * @this {Processor}
 */
export default function remarkFrontmatter() {
  const data = this.data()
  data.micromarkExtensions ||= []
  data.micromarkExtensions.push(
    gfmAutolinkLiteral(),
    gfmFootnote(),
    gfmStrikethrough(),
    gfmTable(),
    gfmTaskListItem()
  )
}
