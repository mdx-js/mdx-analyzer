/**
 * @import {Processor} from 'unified'
 */

// eslint-disable-next-line import-x/no-extraneous-dependencies
import {frontmatter} from 'micromark-extension-frontmatter'

/**
 * @this {Processor}
 */
export default function remarkFrontmatter() {
  const data = this.data()
  data.micromarkExtensions ||= []
  data.micromarkExtensions.push(frontmatter(['toml', 'yaml']))
}
