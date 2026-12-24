import assert from 'node:assert/strict'
import {describe, test} from 'node:test'

import {directive} from 'micromark-extension-directive'

import {create, createTestService} from '../test-utils.js'

describe('block quote', () => {
  test('one', () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '> block',
      '> quote',
      '> content'
    ])

    const result = ls.provideFoldingRanges(document)
    assert.deepEqual(result, [{endLine: 2, startLine: 0}])
  })

  test('nested', () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '> top level block quote',
      '>',
      '> > nested block quote',
      '> >',
      '> > > doublenested block quote'
    ])

    const result = ls.provideFoldingRanges(document)
    assert.deepEqual(result, [
      {endLine: 4, startLine: 0},
      {endLine: 4, startLine: 2},
      {endLine: 4, startLine: 4}
    ])
  })
})

describe('code block', () => {
  test('one', () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '```js',
      'console.log("Hello mdx!")',
      '```'
    ])

    const result = ls.provideFoldingRanges(document)
    assert.deepEqual(result, [{endLine: 2, startLine: 0}])
  })
})

describe('list', () => {
  test('ordered', () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '1. first',
      '2. second',
      '3. third',
      '4. fourth'
    ])

    const result = ls.provideFoldingRanges(document)
    assert.deepEqual(result, [{endLine: 3, startLine: 0}])
  })

  test('unordered', () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '- first',
      '- second',
      '- third',
      '- fourth'
    ])

    const result = ls.provideFoldingRanges(document)
    assert.deepEqual(result, [{endLine: 3, startLine: 0}])
  })

  test('nested', () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '- 1. first',
      '  2. second',
      '- 1. third',
      '  2. fourth'
    ])

    const result = ls.provideFoldingRanges(document)
    assert.deepEqual(result, [
      {endLine: 3, startLine: 0},
      {endLine: 1, startLine: 0},
      {endLine: 3, startLine: 2}
    ])
  })
})

describe('directive container', () => {
  const ls = createTestService()
  ls.setExtensions([directive()])
  const document = create('file:///test.mdx', [
    'before',
    ':::section',
    'between',
    ':::',
    'after'
  ])

  const result = ls.provideFoldingRanges(document)
  assert.deepEqual(result, [{endLine: 3, startLine: 1}])
})

describe('heading', () => {
  test('ATX', () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      '# Heading 1.1',
      '',
      'paragraph text.',
      '',
      '# Heading 1.2',
      '',
      'paragraph text.',
      '',
      '## Heading 2.1',
      '',
      'paragraph text.',
      '',
      '## Heading 2.2',
      '',
      'paragraph text.',
      '',
      '### Heading 3.1',
      '',
      'paragraph text.',
      '',
      '### Heading 3.2',
      '',
      'paragraph text.',
      '',
      '#### Heading 4.1',
      '',
      'paragraph text.',
      '',
      '#### Heading 4.2',
      '',
      'paragraph text.',
      '',
      '##### Heading 5.1',
      '',
      'paragraph text.',
      '',
      '##### Heading 5.2',
      '',
      'paragraph text.',
      '',
      '###### Heading 6.1',
      '',
      'paragraph text.',
      '',
      '###### Heading 6.2',
      '',
      'paragraph text.',
      ''
    ])

    const result = ls.provideFoldingRanges(document)
    assert.deepEqual(result, [
      {endLine: 2, startLine: 0},
      {endLine: 10, startLine: 8},
      {endLine: 18, startLine: 16},
      {endLine: 26, startLine: 24},
      {endLine: 34, startLine: 32},
      {endLine: 42, startLine: 40},
      {endLine: 46, startLine: 44},
      {endLine: 46, startLine: 36},
      {endLine: 46, startLine: 28},
      {endLine: 46, startLine: 20},
      {endLine: 46, startLine: 12},
      {endLine: 46, startLine: 4}
    ])
  })

  test('setext', () => {
    const ls = createTestService()
    const document = create('file:///test.mdx', [
      'Heading 1.1',
      '===',
      '',
      'paragraph text.',
      '',
      'Heading 1.2',
      '===',
      '',
      'paragraph text.',
      '',
      'Heading 2.1',
      '---',
      '',
      'paragraph text.',
      '',
      'Heading 2.2',
      '---',
      '',
      'paragraph text.',
      '',
      '### Heading 3.1',
      '',
      'paragraph text.',
      '',
      '### Heading 3.2',
      '',
      'paragraph text.',
      '',
      '#### Heading 4.1',
      '',
      'paragraph text.',
      '',
      '#### Heading 4.2',
      '',
      'paragraph text.',
      '',
      '##### Heading 5.1',
      '',
      'paragraph text.',
      '',
      '##### Heading 5.2',
      '',
      'paragraph text.',
      '',
      '###### Heading 6.1',
      '',
      'paragraph text.',
      '',
      '###### Heading 6.2',
      '',
      'paragraph text.',
      ''
    ])

    const result = ls.provideFoldingRanges(document)
    assert.deepEqual(result, [
      {endLine: 13, startLine: 11},
      {endLine: 18, startLine: 16},
      {endLine: 22, startLine: 20},
      {endLine: 30, startLine: 28},
      {endLine: 38, startLine: 36},
      {endLine: 46, startLine: 44},
      {endLine: 50, startLine: 48},
      {endLine: 50, startLine: 40},
      {endLine: 50, startLine: 32},
      {endLine: 50, startLine: 24},
      {endLine: 50, startLine: 6},
      {endLine: 50, startLine: 1}
    ])
  })
})
