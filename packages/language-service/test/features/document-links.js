import assert from 'node:assert/strict'
import {test} from 'node:test'

import {gfmAutolinkLiteral} from 'micromark-extension-gfm-autolink-literal'

import {create, createTestService} from '../test-utils.js'

test('absolute', () => {
  const ls = createTestService()
  ls.setExtensions([gfmAutolinkLiteral()])
  const document = create('file:///test.mdx', [
    '[](https://example.com/)',
    '',
    '![](https://example.com/image.png)',
    '',
    '[reference]: https://reference.example',
    '',
    'https://gfm-autolink-literal.example'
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
    },
    {
      range: {
        end: {
          character: 36,
          line: 6
        },
        start: {
          character: 0,
          line: 6
        }
      },
      target: 'https://gfm-autolink-literal.example/'
    }
  ])
})

test('relative', () => {
  const ls = createTestService()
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

test('query', () => {
  const ls = createTestService()
  const document = create('file:///home/user/project/test.mdx', [
    '[](./document.mdx?query=1)',
    '',
    '[](https://example.com?query=1)'
  ])

  const result = ls.provideDocumentLinks(document)

  assert.deepEqual(result, [
    {
      range: {
        end: {character: 25, line: 0},
        start: {character: 3, line: 0}
      },
      target: 'file:///home/user/project/document.mdx'
    },
    {
      range: {
        end: {character: 30, line: 2},
        start: {character: 3, line: 2}
      },
      target: 'https://example.com/?query=1'
    }
  ])
})

test('hash', () => {
  const ls = createTestService()
  const document = create('file:///home/user/project/test.mdx', [
    '[](./document.mdx#hash)',
    '',
    '[](https://example.com#hash)'
  ])

  const result = ls.provideDocumentLinks(document)

  assert.deepEqual(result, [
    {
      range: {
        end: {character: 22, line: 0},
        start: {character: 3, line: 0}
      },
      target: 'file:///home/user/project/document.mdx'
    },
    {
      range: {
        end: {character: 27, line: 2},
        start: {character: 3, line: 2}
      },
      target: 'https://example.com/#hash'
    }
  ])
})
