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
    expected: 'Point at start of a `word`.'
  },
  {
    input: 'Point at end of a word.',
    range: emptyRange(0, 22),
    expected: 'Point at end of a `word`.'
  },
  {
    input: 'Point at middle of a word.',
    range: emptyRange(0, 23),
    expected: 'Point at middle of a `word`.'
  },
  {
    input: 'Point at outside of a  word',
    range: emptyRange(0, 22),
    expected: 'Point at outside of a  word'
  },
  {
    input: 'Point at start of `inline code`.',
    range: emptyRange(0, 19),
    expected: 'Point at start of inline code.'
  },
  {
    input: 'Point at end of `inline code`.',
    range: emptyRange(0, 28),
    expected: 'Point at end of inline code.'
  },
  {
    input: 'Point at middle of `inline code`.',
    range: emptyRange(0, 25),
    expected: 'Point at middle of inline code.'
  },
  {
    input: 'Range inside of `inline code`.',
    range: {start: {line: 0, character: 18}, end: {line: 0, character: 27}},
    expected: 'Range inside of `i`nline cod`e`.'
  },
  {
    input: 'Range `spanning` `multiple` `inline code`.',
    range: {start: {line: 0, character: 11}, end: {line: 0, character: 35}},
    expected: 'Range `span`ning multiple inline` code`.'
  },
  {
    input: 'Outer `inline code` mapping removed.',
    range: {start: {line: 0, character: 6}, end: {line: 0, character: 19}},
    expected: 'Outer inline code mapping removed.'
  },
  {
    input: 'Inner `inline code` mapping removed.',
    range: {start: {line: 0, character: 7}, end: {line: 0, character: 18}},
    expected: 'Inner inline code mapping removed.'
  }
]

describe('toggle inline code', () => {
  for (const testCase of testCases) {
    test(`${inspect(testCase.input)} → ${inspect(testCase.expected)}`, () => {
      const uri = 'file:///test.mdx'
      const document = TextDocument.create(uri, 'mdx', 1, testCase.input)
      const result = ls.commands.toggleInlineCode(document, testCase.range)
      const updated = TextDocument.applyEdits(
        document,
        nonNull(result.changes)[uri]
      )
      assert.equal(updated, testCase.expected)
    })
  }
})
