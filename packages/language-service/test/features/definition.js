import assert from 'node:assert/strict'
import {describe, test} from 'node:test'

import {create, createTestService} from '../test-utils.js'

describe('link reference', () => {
  test('one', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '[example][example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = await ls.provideDefinition(document, {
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

  test('first entry matches on conflict', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '[example.com]: https://example.com',
      '',
      '[example][example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = await ls.provideDefinition(document, {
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

  test('implicit', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '[example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = await ls.provideDefinition(document, {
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

  test('before', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '',
      '[example][example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = await ls.provideDefinition(document, {
      line: 0,
      character: 0
    })

    assert.deepEqual(result, [])
  })

  test('after', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '[example][example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = await ls.provideDefinition(document, {
      line: 1,
      character: 0
    })

    assert.deepEqual(result, [])
  })
})

describe('image reference', () => {
  test('one', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '![][yoshi]',
      '',
      '[yoshi]: https://image.example/yoshi.png'
    ])

    const result = await ls.provideDefinition(document, {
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

  test('first entry matches on conflict', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '[example.com]: https://example.com',
      '',
      '[example][example.com]',
      '',
      '[example.com]: https://example.com'
    ])

    const result = await ls.provideDefinition(document, {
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

describe('heading', () => {
  test('hash link supports ATX', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '# Heading A',
      '',
      '[heading](#heading-a)'
    ])

    const result = await ls.provideDefinition(document, {
      line: 2,
      character: 15
    })

    assert.deepEqual(result, [
      {
        originSelectionRange: {
          end: {character: 20, line: 2},
          start: {character: 10, line: 2}
        },
        targetRange: {
          end: {character: 11, line: 0},
          start: {character: 0, line: 0}
        },
        targetSelectionRange: {
          end: {character: 11, line: 0},
          start: {character: 2, line: 0}
        },
        targetUri: 'file:///test.mdx'
      }
    ])
  })

  test('hash link supports setext', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      'Heading A',
      '---',
      '',
      '[heading](#heading-a)'
    ])

    const result = await ls.provideDefinition(document, {
      line: 3,
      character: 15
    })

    assert.deepEqual(result, [
      {
        originSelectionRange: {
          end: {character: 20, line: 3},
          start: {character: 10, line: 3}
        },
        targetRange: {
          end: {character: 3, line: 1},
          start: {character: 0, line: 0}
        },
        targetSelectionRange: {
          end: {character: 9, line: 0},
          start: {character: 0, line: 0}
        },
        targetUri: 'file:///test.mdx'
      }
    ])
  })

  test('hash link leads to first', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '# Heading',
      '# Heading',
      '',
      '[heading](#heading)'
    ])

    const result = await ls.provideDefinition(document, {
      line: 3,
      character: 15
    })

    assert.deepEqual(result, [
      {
        originSelectionRange: {
          end: {character: 18, line: 3},
          start: {character: 10, line: 3}
        },
        targetRange: {
          end: {character: 9, line: 0},
          start: {character: 0, line: 0}
        },
        targetSelectionRange: {
          end: {character: 9, line: 0},
          start: {character: 2, line: 0}
        },
        targetUri: 'file:///test.mdx'
      }
    ])
  })

  test('hash link increments', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '# Heading',
      '# Heading',
      '',
      '[heading](#heading-1)'
    ])

    const result = await ls.provideDefinition(document, {
      line: 3,
      character: 15
    })

    assert.deepEqual(result, [
      {
        originSelectionRange: {
          end: {character: 20, line: 3},
          start: {character: 10, line: 3}
        },
        targetRange: {
          end: {character: 9, line: 1},
          start: {character: 0, line: 1}
        },
        targetSelectionRange: {
          end: {character: 9, line: 1},
          start: {character: 2, line: 1}
        },
        targetUri: 'file:///test.mdx'
      }
    ])
  })

  test('external hash link', async () => {
    const ls = createTestService({
      '/external.md': '# Heading'
    })
    const document = create('file:///test.mdx', [
      '# Heading A',
      '',
      '[heading](./external.md#heading)'
    ])

    const result = await ls.provideDefinition(document, {
      line: 2,
      character: 15
    })

    assert.deepEqual(result, [
      {
        originSelectionRange: {
          end: {character: 31, line: 2},
          start: {character: 10, line: 2}
        },
        targetRange: {
          end: {character: 9, line: 0},
          start: {character: 0, line: 0}
        },
        targetSelectionRange: {
          end: {character: 9, line: 0},
          start: {character: 2, line: 0}
        },
        targetUri: 'file:///external.md'
      }
    ])
  })

  test('external invalid heading', async () => {
    const ls = createTestService({
      '/external.md': '# Heading'
    })
    const document = create('file:///test.mdx', [
      '# Heading A',
      '',
      '[heading](./external.md#invalid)'
    ])

    const result = await ls.provideDefinition(document, {
      line: 2,
      character: 15
    })

    assert.deepEqual(result, [])
  })

  test('external non-existent', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '# Heading A',
      '',
      '[heading](./external.md#heading)'
    ])

    const result = await ls.provideDefinition(document, {
      line: 2,
      character: 15
    })

    assert.deepEqual(result, [])
  })

  test('external non-markdown', async () => {
    const ls = createTestService({
      '/external.js': ''
    })
    const document = create('file:///test.mdx', [
      '# Heading A',
      '',
      '[heading](./external.js#heading)'
    ])

    const result = await ls.provideDefinition(document, {
      line: 2,
      character: 15
    })

    assert.deepEqual(result, [])
  })
})
