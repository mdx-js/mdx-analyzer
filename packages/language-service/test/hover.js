import assert from 'node:assert/strict'
import {describe, test} from 'node:test'

import {createTextDocument, doHover} from '@mdx-js/language-service'

const m = createTextDocument()

describe('image', () => {
  test('full URL', () => {
    const document = m.create(
      'file:///test.mdx',
      'mdx',
      1,
      '![](https://example.com/image.png)'
    )

    const result = doHover(document, m.getEvents(document), {
      line: 0,
      character: 10
    })

    assert.deepEqual(result, {
      contents: {
        kind: 'markdown',
        value:
          '[![](https://example.com/image.png)](https://example.com/image.png)\n'
      },
      range: {
        end: {character: 33, line: 0},
        start: {character: 4, line: 0}
      }
    })
  })

  test('relative', () => {
    const document = m.create('file:///test.mdx', 'mdx', 1, '![](flowers.jpeg)')

    const result = doHover(document, m.getEvents(document), {
      line: 0,
      character: 10
    })

    assert.deepEqual(result, {
      contents: {
        kind: 'markdown',
        value: '[![](file:///flowers.jpeg)](file:///flowers.jpeg)\n'
      },
      range: {
        end: {character: 16, line: 0},
        start: {character: 4, line: 0}
      }
    })
  })

  test('alt', () => {
    const document = m.create(
      'file:///test.mdx',
      'mdx',
      1,
      '![Yoshi](yoshi.png)'
    )

    const result = doHover(document, m.getEvents(document), {
      line: 0,
      character: 10
    })

    assert.deepEqual(result, {
      contents: {
        kind: 'markdown',
        value: '[![Yoshi](file:///yoshi.png)](file:///yoshi.png)\n'
      },
      range: {
        end: {character: 18, line: 0},
        start: {character: 9, line: 0}
      }
    })
  })

  test('title', () => {
    const document = m.create(
      'file:///test.mdx',
      'mdx',
      1,
      '![](mario.png "Mario")'
    )

    const result = doHover(document, m.getEvents(document), {
      line: 0,
      character: 10
    })

    assert.deepEqual(result, {
      contents: {
        kind: 'markdown',
        value: '[![](file:///mario.png "Mario")](file:///mario.png "Mario")\n'
      },
      range: {
        end: {character: 13, line: 0},
        start: {character: 4, line: 0}
      }
    })
  })
})

describe('link', () => {
  test('full URL', () => {
    const document = m.create(
      'file:///test.mdx',
      'mdx',
      1,
      '[](https://example.com/favicon.ico)'
    )

    const result = doHover(document, m.getEvents(document), {
      line: 0,
      character: 10
    })

    assert.deepEqual(result, {
      contents: {
        kind: 'markdown',
        value:
          '[![](https://example.com/favicon.ico)](https://example.com/favicon.ico)\n'
      },
      range: {
        end: {character: 34, line: 0},
        start: {character: 3, line: 0}
      }
    })
  })
})
