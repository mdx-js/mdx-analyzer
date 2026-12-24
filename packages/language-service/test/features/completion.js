import assert from 'node:assert/strict'
import {describe, test} from 'node:test'

import {create, createTestService} from '../test-utils.js'

describe('destination', () => {
  test('empty', async () => {
    const ls = createTestService({
      '/a/sibling.txt': '',
      '/b/other.txt': ''
    })
    const document = create('file:///a/test.mdx', [
      '# Heading 1',
      '',
      '## Heading 2',
      '',
      '[]()'
    ])

    const result = await ls.provideCompletion(document, {
      line: 4,
      character: 3
    })

    assert.deepEqual(result, [
      {
        documentation: {
          kind: 'markdown',
          value: '```markdown\n# Heading 1\n```\n'
        },
        kind: 18,
        label: '#heading-1',
        textEdit: {
          newText: '#heading-1',
          range: {
            end: {character: 3, line: 4},
            start: {character: 3, line: 4}
          }
        }
      },
      {
        documentation: {
          kind: 'markdown',
          value: '```markdown\n## Heading 2\n```\n'
        },
        kind: 18,
        label: '#heading-2',
        textEdit: {
          newText: '#heading-2',
          range: {
            end: {character: 3, line: 4},
            start: {character: 3, line: 4}
          }
        }
      },
      {
        documentation: {
          kind: 'markdown',
          value: 'Link to [`./sibling.txt`](file:///a/sibling.txt).\n'
        },
        kind: 17,
        label: './sibling.txt',
        textEdit: {
          newText: './sibling.txt',
          range: {
            end: {
              character: 3,
              line: 4
            },
            start: {
              character: 3,
              line: 4
            }
          }
        }
      }
    ])
  })

  test('partial heading', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '# Heading 1',
      '',
      '## Heading 2',
      '',
      '[](#h)'
    ])

    const result = await ls.provideCompletion(document, {
      line: 4,
      character: 5
    })

    assert.deepEqual(result, [
      {
        documentation: {
          kind: 'markdown',
          value: '```markdown\n# Heading 1\n```\n'
        },
        kind: 18,
        label: '#heading-1',
        textEdit: {
          newText: '#heading-1',
          range: {
            end: {character: 5, line: 4},
            start: {character: 3, line: 4}
          }
        }
      },
      {
        documentation: {
          kind: 'markdown',
          value: '```markdown\n## Heading 2\n```\n'
        },
        kind: 18,
        label: '#heading-2',
        textEdit: {
          newText: '#heading-2',
          range: {
            end: {character: 5, line: 4},
            start: {character: 3, line: 4}
          }
        }
      }
    ])
  })

  test('partial heading destination string', async () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '# Heading 1',
      '',
      '[heading1]: #h'
    ])

    const result = await ls.provideCompletion(document, {
      line: 2,
      character: 13
    })

    assert.deepEqual(result, [
      {
        documentation: {
          kind: 'markdown',
          value: '```markdown\n# Heading 1\n```\n'
        },
        kind: 18,
        label: '#heading-1',
        textEdit: {
          newText: '#heading-1',
          range: {
            end: {character: 14, line: 2},
            start: {character: 12, line: 2}
          }
        }
      }
    ])
  })

  test('sibling directory', async () => {
    const ls = createTestService({
      '/a/sibling/file.txt': ''
    })
    const document = create('file:///a/test.mdx', ['[](sibling/)'])

    const result = await ls.provideCompletion(document, {
      line: 0,
      character: 11
    })

    assert.deepEqual(result, [
      {
        documentation: {
          kind: 'markdown',
          value: 'Link to [`sibling/file.txt`](file:///a/sibling/file.txt).\n'
        },
        kind: 17,
        label: 'sibling/file.txt',
        textEdit: {
          newText: 'sibling/file.txt',
          range: {
            end: {character: 11, line: 0},
            start: {character: 3, line: 0}
          }
        }
      }
    ])
  })

  test('parent directory', async () => {
    const ls = createTestService({
      '/a/sibling/file.txt': ''
    })
    const document = create('file:///a/test.mdx', ['[](../)'])

    const result = await ls.provideCompletion(document, {
      line: 0,
      character: 6
    })

    assert.deepEqual(result, [
      {
        documentation: {
          kind: 'markdown',
          value: 'Link to ../a/.\n'
        },
        kind: 19,
        label: '../a/',
        textEdit: {
          newText: '../a/',
          range: {
            end: {
              character: 6,
              line: 0
            },
            start: {
              character: 3,
              line: 0
            }
          }
        }
      }
    ])
  })

  test('external MDX heading', async () => {
    const ls = createTestService({
      '/external.mdx': '# Title\n\n## Heading'
    })
    const document = create('file:///text.mdx', ['[](external.mdx#)'])

    const result = await ls.provideCompletion(document, {
      line: 0,
      character: 16
    })

    assert.deepEqual(result, [
      {
        documentation: {
          kind: 'markdown',
          value: '```markdown\n# Title\n```\n'
        },
        kind: 18,
        label: 'external.mdx#title',
        textEdit: {
          newText: 'external.mdx#title',
          range: {
            end: {character: 16, line: 0},
            start: {character: 3, line: 0}
          }
        }
      },
      {
        documentation: {
          kind: 'markdown',
          value: '```markdown\n## Heading\n```\n'
        },
        kind: 18,
        label: 'external.mdx#heading',
        textEdit: {
          newText: 'external.mdx#heading',
          range: {
            end: {character: 16, line: 0},
            start: {character: 3, line: 0}
          }
        }
      }
    ])
  })

  test('external markdown heading', async () => {
    const ls = createTestService({
      '/external.md': '# Title\n\n## Heading'
    })
    const document = create('file:///text.mdx', ['[](external.md#)'])

    const result = await ls.provideCompletion(document, {
      line: 0,
      character: 15
    })

    assert.deepEqual(result, [
      {
        documentation: {
          kind: 'markdown',
          value: '```markdown\n# Title\n```\n'
        },
        kind: 18,
        label: 'external.md#title',
        textEdit: {
          newText: 'external.md#title',
          range: {
            end: {character: 15, line: 0},
            start: {character: 3, line: 0}
          }
        }
      },
      {
        documentation: {
          kind: 'markdown',
          value: '```markdown\n## Heading\n```\n'
        },
        kind: 18,
        label: 'external.md#heading',
        textEdit: {
          newText: 'external.md#heading',
          range: {
            end: {character: 15, line: 0},
            start: {character: 3, line: 0}
          }
        }
      }
    ])
  })

  test('external double quoted heading', async () => {
    const ls = createTestService({
      '/external.html': '<div id="app"></div>'
    })
    const document = create('file:///text.mdx', ['[](external.html#)'])

    const result = await ls.provideCompletion(document, {
      line: 0,
      character: 17
    })

    assert.deepEqual(result, [
      {
        kind: 18,
        label: 'external.html#app',
        textEdit: {
          newText: 'external.html#app',
          range: {
            end: {character: 17, line: 0},
            start: {character: 3, line: 0}
          }
        }
      }
    ])
  })

  test('external single quoted heading', async () => {
    const ls = createTestService({
      '/external.jsx': "export default () => <div id = 'app' />"
    })
    const document = create('file:///text.mdx', ['[](external.jsx#)'])

    const result = await ls.provideCompletion(document, {
      line: 0,
      character: 16
    })

    assert.deepEqual(result, [
      {
        kind: 18,
        label: 'external.jsx#app',
        textEdit: {
          newText: 'external.jsx#app',
          range: {
            end: {character: 16, line: 0},
            start: {character: 3, line: 0}
          }
        }
      }
    ])
  })
})
