import assert from 'node:assert/strict'
import {describe, test} from 'node:test'

import {doDefinition} from '@mdx-js/language-service'

import {create} from './test-utils.js'

describe('link', () => {
  test('one', () => {
    const [document, events] = create('file:///test.mdx', [
      '[example][example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = doDefinition(document, events, {
      line: 0,
      character: 15
    })

    assert.deepEqual(result, [
      {
        originSelectionRange: {
          end: {character: 21, line: 0},
          start: {character: 10, line: 0}
        },
        targetRange: {
          end: {character: 34, line: 2},
          start: {character: 0, line: 2}
        },
        targetSelectionRange: {
          end: {character: 12, line: 2},
          start: {character: 1, line: 2}
        },
        targetUri: 'file:///test.mdx'
      }
    ])
  })

  test('first entry matches on conflict', () => {
    const [document, events] = create('file:///test.mdx', [
      '[example.com]: https://example.com',
      '',
      '[example][example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = doDefinition(document, events, {
      line: 2,
      character: 15
    })

    assert.deepEqual(result, [
      {
        originSelectionRange: {
          end: {character: 21, line: 2},
          start: {character: 10, line: 2}
        },
        targetRange: {
          end: {character: 34, line: 0},
          start: {character: 0, line: 0}
        },
        targetSelectionRange: {
          end: {character: 12, line: 0},
          start: {character: 1, line: 0}
        },
        targetUri: 'file:///test.mdx'
      }
    ])
  })

  test('implicit', () => {
    const [document, events] = create('file:///test.mdx', [
      '[example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = doDefinition(document, events, {
      line: 0,
      character: 10
    })

    assert.deepEqual(result, [
      {
        originSelectionRange: {
          end: {character: 12, line: 0},
          start: {character: 1, line: 0}
        },
        targetRange: {
          end: {character: 34, line: 2},
          start: {character: 0, line: 2}
        },
        targetSelectionRange: {
          end: {character: 12, line: 2},
          start: {character: 1, line: 2}
        },
        targetUri: 'file:///test.mdx'
      }
    ])
  })

  test('before', () => {
    const [document, events] = create('file:///test.mdx', [
      '',
      '[example][example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = doDefinition(document, events, {
      line: 0,
      character: 0
    })

    assert.deepEqual(result, [])
  })

  test('after', () => {
    const [document, events] = create('file:///test.mdx', [
      '[example][example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = doDefinition(document, events, {
      line: 1,
      character: 0
    })

    assert.deepEqual(result, [])
  })
})

describe('image', () => {
  test('one', () => {
    const [document, events] = create('file:///test.mdx', [
      '![][yoshi]',
      '',
      '[yoshi]: https://image.example/yoshi.png'
    ])

    const result = doDefinition(document, events, {
      line: 0,
      character: 5
    })

    assert.deepEqual(result, [
      {
        originSelectionRange: {
          end: {character: 9, line: 0},
          start: {character: 4, line: 0}
        },
        targetRange: {
          end: {character: 40, line: 2},
          start: {character: 0, line: 2}
        },
        targetSelectionRange: {
          end: {character: 6, line: 2},
          start: {character: 1, line: 2}
        },
        targetUri: 'file:///test.mdx'
      }
    ])
  })

  test('first entry matches on conflict', () => {
    const [document, events] = create('file:///test.mdx', [
      '[example.com]: https://example.com',
      '',
      '[example][example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = doDefinition(document, events, {
      line: 2,
      character: 15
    })

    assert.deepEqual(result, [
      {
        originSelectionRange: {
          end: {character: 21, line: 2},
          start: {character: 10, line: 2}
        },
        targetRange: {
          end: {character: 34, line: 0},
          start: {character: 0, line: 0}
        },
        targetSelectionRange: {
          end: {character: 12, line: 0},
          start: {character: 1, line: 0}
        },
        targetUri: 'file:///test.mdx'
      }
    ])
  })
})
