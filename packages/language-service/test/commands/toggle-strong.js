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
    expected: 'Point at start of a **word**.'
  },
  {
    input: 'Point at end of a word.',
    range: emptyRange(0, 22),
    expected: 'Point at end of a **word**.'
  },
  {
    input: 'Point at middle of a word.',
    range: emptyRange(0, 23),
    expected: 'Point at middle of a **word**.'
  },
  {
    input: 'Point at outside of a  word',
    range: emptyRange(0, 22),
    expected: 'Point at outside of a  word'
  },
  {
    input: 'Point at start of **strong**.',
    range: emptyRange(0, 20),
    expected: 'Point at start of strong.'
  },
  {
    input: 'Point at end of **strong**.',
    range: emptyRange(0, 24),
    expected: 'Point at end of strong.'
  },
  {
    input: 'Point at middle of **strong**.',
    range: emptyRange(0, 24),
    expected: 'Point at middle of strong.'
  },
  {
    input: 'Range inside of **strong**.',
    range: {start: {line: 0, character: 19}, end: {line: 0, character: 23}},
    expected: 'Range inside of **s**tron**g**.'
  },
  {
    input: 'Range **spanning** **multiple** **strong**.',
    range: {start: {line: 0, character: 12}, end: {line: 0, character: 37}},
    expected: 'Range **span**ning multiple str**ong**.'
  },
  {
    input: 'Outer **strong** mapping removed.',
    range: {start: {line: 0, character: 6}, end: {line: 0, character: 16}},
    expected: 'Outer strong mapping removed.'
  },
  {
    input: 'Inner **strong** mapping removed.',
    range: {start: {line: 0, character: 8}, end: {line: 0, character: 14}},
    expected: 'Inner strong mapping removed.'
  }
]

describe('toggle strong', () => {
  for (const testCase of testCases) {
    test(`${inspect(testCase.input)} → ${inspect(testCase.expected)}`, () => {
      const uri = 'file:///test.mdx'
      const document = TextDocument.create(uri, 'mdx', 1, testCase.input)
      const result = ls.commands.toggleStrong(document, testCase.range)
      const updated = TextDocument.applyEdits(
        document,
        nonNull(result.changes)[uri]
      )
      assert.equal(updated, testCase.expected)
    })
  }
})
