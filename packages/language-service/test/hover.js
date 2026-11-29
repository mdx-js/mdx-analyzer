import assert from 'node:assert/strict'
import {describe, test} from 'node:test'

import {provideHover} from '@mdx-js/language-service'

import {create} from './test-utils.js'

describe('image', () => {
  test('full URL', () => {
    const [document, events] = create('file:///test.mdx', [
      '![](https://example.com/image.png)'
    ])

    const result = provideHover(document, events, {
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
    const [document, events] = create('file:///test.mdx', ['![](flowers.jpeg)'])

    const result = provideHover(document, events, {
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
    const [document, events] = create('file:///test.mdx', [
      '![Yoshi](yoshi.png)'
    ])

    const result = provideHover(document, events, {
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
    const [document, events] = create('file:///test.mdx', [
      '![](mario.png "Mario")'
    ])

    const result = provideHover(document, events, {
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
    const [document, events] = create('file:///test.mdx', [
      '[](https://example.com/favicon.ico)'
    ])

    const result = provideHover(document, events, {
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
