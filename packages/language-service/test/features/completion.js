import assert from 'node:assert/strict'
import {describe, test} from 'node:test'

import {createLanguageService} from '@mdx-js/language-service'

import {create} from '../test-utils.js'

const ls = createLanguageService()

describe('destination', () => {
  test('empty heading', () => {
    const document = create('file:///test.mdx', [
      '# Heading 1',
      '',
      '## Heading 2',
      '',
      '[]()'
    ])

    const result = ls.provideCompletion(document, {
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
      }
    ])
  })

  test('partial heading', () => {
    const document = create('file:///test.mdx', [
      '# Heading 1',
      '',
      '## Heading 2',
      '',
      '[](#h)'
    ])

    const result = ls.provideCompletion(document, {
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

  test('partial destination string', () => {
    const document = create('file:///test.mdx', [
      '# Heading 1',
      '',
      '[heading1]: #h'
    ])

    const result = ls.provideCompletion(document, {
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
})
