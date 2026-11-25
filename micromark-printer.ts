import {readFile} from 'node:fs/promises'
import {inspect} from 'node:util'

import {Parser} from 'acorn'
import jsx from 'acorn-jsx'
import {parse, postprocess, preprocess} from 'micromark'
import {frontmatter} from 'micromark-extension-frontmatter'
import {gfmAutolinkLiteral} from 'micromark-extension-gfm-autolink-literal'
import {gfmFootnote} from 'micromark-extension-gfm-footnote'
import {gfmStrikethrough} from 'micromark-extension-gfm-strikethrough'
import {gfmTable} from 'micromark-extension-gfm-table'
import {gfmTaskListItem} from 'micromark-extension-gfm-task-list-item'
import {math} from 'micromark-extension-math'
import {mdxJsx} from 'micromark-extension-mdx-jsx'
import {mdxMd} from 'micromark-extension-mdx-md'
import {mdxjsEsm} from 'micromark-extension-mdxjs-esm'

export const acorn = Parser.extend(jsx())

const content = await readFile(process.argv[2], 'utf8')

const events = postprocess(
  parse({
    extensions: [
      mdxJsx({acorn}),
      mdxMd(),
      mdxjsEsm({acorn}),
      frontmatter(['toml', 'yaml']),
      gfmAutolinkLiteral(),
      gfmFootnote(),
      gfmStrikethrough(),
      gfmTable(),
      gfmTaskListItem(),
      math()
    ]
  })
    .document()
    .write(preprocess()(content, undefined, true))
)

let indent = 0
for (const [event, token] of events) {
  if (event === 'exit') {
    indent -= 1
  }
  console.log(
    `${' '.repeat(indent * 2)}${event}:${token.type}`,
    inspect(content.slice(token.start.offset, token.end.offset), {
      colors: true,
      compact: true
    })
  )
  if (event === 'enter') {
    indent += 1
  }
}
