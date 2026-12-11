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
})
