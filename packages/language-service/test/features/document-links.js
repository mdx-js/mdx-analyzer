import assert from 'node:assert/strict'
import {test} from 'node:test'

import {createLanguageService} from '@mdx-js/language-service'

import {create} from '../test-utils.js'

const ls = createLanguageService()

test('absolute', () => {
  const document = create('file:///test.mdx', [
    '[](https://example.com/)',
    '',
    '![](https://example.com/image.png)',
    '',
    '[reference]: https://reference.example'
  ])

  const result = ls.provideDocumentLinks(document)

  assert.deepEqual(result, [
    {
      range: {
        end: {character: 23, line: 0},
        start: {character: 3, line: 0}
      },
      target: 'https://example.com/'
    },
    {
      range: {
        end: {character: 33, line: 2},
        start: {character: 4, line: 2}
      },
      target: 'https://example.com/image.png'
    },
    {
      range: {
        end: {character: 38, line: 4},
        start: {character: 13, line: 4}
      },
      target: 'https://reference.example/'
    }
  ])
})

test('relative', () => {
  const document = create('file:///home/user/project/test.mdx', [
    '[](./document.mdx)',
    '',
    '![](../assets/image.svg)',
    '',
    '[reference]: /tmp/example.md'
  ])

  const result = ls.provideDocumentLinks(document)

  assert.deepEqual(result, [
    {
      range: {
        end: {character: 17, line: 0},
        start: {character: 3, line: 0}
      },
      target: 'file:///home/user/project/document.mdx'
    },
    {
      range: {
        end: {character: 23, line: 2},
        start: {character: 4, line: 2}
      },
      target: 'file:///home/user/assets/image.svg'
    },
    {
      range: {
        end: {character: 28, line: 4},
        start: {character: 13, line: 4}
      },
      target: 'file:///tmp/example.md'
    }
  ])
})
