/**
 * @import {ToggleTestCase} from '../test-utils.js'
 */

import assert from 'node:assert/strict'
import {describe, test} from 'node:test'
import {inspect} from 'node:util'

import {createLanguageService} from '@mdx-js/language-service'
import {TextDocument} from 'vscode-languageserver-textdocument'

import {nonNull} from '../../lib/util/misc.js'
import {emptyRange} from '../test-utils.js'

const ls = createLanguageService()

/**
 * @type {ToggleTestCase[]}
 */
const testCases = [
  {
    input: 'Point at start of a word.',
    range: emptyRange(0, 20),
    expected: 'Point at start of a *word*.'
  },
  {
    input: 'Point at end of a word.',
    range: emptyRange(0, 22),
    expected: 'Point at end of a *word*.'
  },
  {
    input: 'Point at middle of a word.',
    range: emptyRange(0, 23),
    expected: 'Point at middle of a *word*.'
  },
  {
    input: 'Point at outside of a  word',
    range: emptyRange(0, 22),
    expected: 'Point at outside of a  word'
  },
  {
    input: 'Point at start of *emphasis*.',
    range: emptyRange(0, 19),
    expected: 'Point at start of emphasis.'
  },
  {
    input: 'Point at end of *emphasis*.',
    range: emptyRange(0, 26),
    expected: 'Point at end of emphasis.'
  },
  {
    input: 'Point at middle of *emphasis*.',
    range: emptyRange(0, 24),
    expected: 'Point at middle of emphasis.'
  },
  {
    input: 'Range inside of *emphasis*.',
    range: {start: {line: 0, character: 18}, end: {line: 0, character: 24}},
    expected: 'Range inside of *e*mphasi*s*.'
  },
  {
    input: 'Range *spanning* *multiple* *emphasis*.',
    range: {start: {line: 0, character: 11}, end: {line: 0, character: 33}},
    expected: 'Range *span*ning multiple emph*asis*.'
  },
  {
    input: 'Outer *emphasis* mapping removed.',
    range: {start: {line: 0, character: 6}, end: {line: 0, character: 16}},
    expected: 'Outer emphasis mapping removed.'
  },
  {
    input: 'Inner *emphasis* mapping removed.',
    range: {start: {line: 0, character: 7}, end: {line: 0, character: 15}},
    expected: 'Inner emphasis mapping removed.'
  }
]

describe('toggle emphasis', () => {
  for (const testCase of testCases) {
    test(`${inspect(testCase.input)} → ${inspect(testCase.expected)}`, () => {
      const uri = 'file:///test.mdx'
      const document = TextDocument.create(uri, 'mdx', 1, testCase.input)
      const result = ls.commands.toggleEmphasis(document, testCase.range)
      const updated = TextDocument.applyEdits(
        document,
        nonNull(result.changes)[uri]
      )
      assert.equal(updated, testCase.expected)
    })
  }
})
