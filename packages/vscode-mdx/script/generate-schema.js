#!/usr/bin/env node

import {readFile, writeFile} from 'node:fs/promises'

// eslint-disable-next-line import-x/no-extraneous-dependencies
import {parse} from 'yaml'

const options = parse(
  await readFile(new URL('options.schema.yaml', import.meta.url), 'utf8')
)

const schema = {
  properties: {
    contentMappers: {
      type: 'array',
      items: {
        if: {
          required: ['package'],
          properties: {
            package: {
              const: '@mdx-js/content-mapper',
              markdownDescription:
                'A content mapper for [MDX](https://mdxjs.com) files.\n\nFor more information, see https://github.com/mdx-js/mdx-analyzer/tree/main/packages/content-mapper.'
            }
          }
        },
        then: {
          properties: {
            extensions: {
              type: 'array',
              markdownDescription:
                'Custom extensions to apply the content mapper to.',
              default: ['.mdx'],
              items: {
                anyOf: [
                  {
                    type: 'string',
                    pattern: '\\.\\w+$'
                  },
                  {
                    enum: [
                      '.mdx',
                      '.md',
                      '.markdown',
                      '.mdown',
                      '.mdwn',
                      '.mkd',
                      '.mkdn',
                      '.mkdown',
                      '.ron',
                      '.ronn'
                    ]
                  }
                ]
              }
            },
            options
          }
        }
      }
    }
  }
}

await writeFile(
  new URL('../tsconfig.schema.json', import.meta.url),
  `${JSON.stringify(schema, undefined, 2)}\n`
)
