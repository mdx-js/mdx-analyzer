import assert from 'node:assert/strict'
import {test} from 'node:test'

import {createLanguageService} from '@mdx-js/language-service'

import {create} from '../test-utils.js'

const ls = createLanguageService()

test('definitions', () => {
  const document = create('file:///test.mdx', [
    '[mdx-logo]: https://mdxjs.com/icon.svg',
    '',
    '[MDX][mdx-logo]',
    '',
    '[mdx-logo]',
    '',
    '[mdx-logo][]',
    '',
    '![MDX][mdx-logo]',
    '',
    '![mdx-logo]',
    '',
    '![mdx-logo][]',
    '',
    '[MDX][not mdx-logo]',
    '',
    '[not mdx-logo]',
    '',
    '[not mdx-logo][]',
    '',
    '![MDX][not mdx-logo]',
    '',
    '![not mdx-logo]',
    '',
    '![not mdx-logo][]',
    '',
    '[mdx-logo]: https://mdxjs.com/icon.svg'
  ])

  const result = ls.provideReferences(document, {
    line: 2,
    character: 10
  })
  assert.deepEqual(result, [
    {
      range: {
        end: {character: 9, line: 0},
        start: {character: 1, line: 0}
      },
      uri: 'file:///test.mdx'
    },
    {
      range: {
        end: {character: 14, line: 2},
        start: {character: 6, line: 2}
      },
      uri: 'file:///test.mdx'
    },
    {
      range: {
        end: {character: 9, line: 4},
        start: {character: 1, line: 4}
      },
      uri: 'file:///test.mdx'
    },
    {
      range: {
        end: {character: 9, line: 6},
        start: {character: 1, line: 6}
      },
      uri: 'file:///test.mdx'
    },
    {
      range: {
        end: {character: 15, line: 8},
        start: {character: 7, line: 8}
      },
      uri: 'file:///test.mdx'
    },
    {
      range: {
        end: {character: 10, line: 10},
        start: {character: 2, line: 10}
      },
      uri: 'file:///test.mdx'
    },
    {
      range: {
        end: {character: 10, line: 12},
        start: {character: 2, line: 12}
      },
      uri: 'file:///test.mdx'
    },
    {
      range: {
        end: {character: 9, line: 26},
        start: {character: 1, line: 26}
      },
      uri: 'file:///test.mdx'
    }
  ])
})
