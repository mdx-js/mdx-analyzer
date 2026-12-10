/**
 * @import {ToggleTestCase} from '../test-utils.js'
 */

import assert from 'node:assert/strict'
import {describe, test} from 'node:test'
import {inspect} from 'node:util'

import {createLanguageService} from '@mdx-js/language-service'
import {gfm} from 'micromark-extension-gfm'
import {TextDocument} from 'vscode-languageserver-textdocument'

import {nonNull} from '../../lib/util/misc.js'
import {emptyRange} from '../test-utils.js'

const ls = createLanguageService()
ls.setExtensions([gfm()])

/**
 * @type {ToggleTestCase[]}
 */
const testCases = [
  {
    input: 'Point at start of a word.',
    range: emptyRange(0, 20),
    expected: 'Point at start of a ~~word~~.'
  },
  {
    input: 'Point at end of a word.',
    range: emptyRange(0, 22),
    expected: 'Point at end of a ~~word~~.'
  },
  {
    input: 'Point at middle of a word.',
    range: emptyRange(0, 23),
    expected: 'Point at middle of a ~~word~~.'
  },
  {
    input: 'Point at outside of a  word',
    range: emptyRange(0, 22),
    expected: 'Point at outside of a  word'
  },
  {
    input: 'Point at start of ~~delete~~.',
    range: emptyRange(0, 20),
    expected: 'Point at start of delete.'
  },
  {
    input: 'Point at end of ~~delete~~.',
    range: emptyRange(0, 24),
    expected: 'Point at end of delete.'
  },
  {
    input: 'Point at middle of ~~delete~~.',
    range: emptyRange(0, 24),
    expected: 'Point at middle of delete.'
  },
  {
    input: 'Range inside of ~~delete~~.',
    range: {start: {line: 0, character: 19}, end: {line: 0, character: 23}},
    expected: 'Range inside of ~~d~~elet~~e~~.'
  },
  {
    input: 'Range ~~spanning~~ ~~multiple~~ ~~delete~~.',
    range: {start: {line: 0, character: 12}, end: {line: 0, character: 37}},
    expected: 'Range ~~span~~ning multiple del~~ete~~.'
  },
  {
    input: 'Outer ~~delete~~ mapping removed.',
    range: {start: {line: 0, character: 6}, end: {line: 0, character: 16}},
    expected: 'Outer delete mapping removed.'
  },
  {
    input: 'Inner ~~delete~~ mapping removed.',
    range: {start: {line: 0, character: 8}, end: {line: 0, character: 14}},
    expected: 'Inner delete mapping removed.'
  }
]

describe('toggle delete', () => {
  for (const testCase of testCases) {
    test(`${inspect(testCase.input)} → ${inspect(testCase.expected)}`, () => {
      const uri = 'file:///test.mdx'
      const document = TextDocument.create(uri, 'mdx', 1, testCase.input)
      const result = ls.commands.toggleDelete(document, testCase.range)
      const updated = TextDocument.applyEdits(
        document,
        nonNull(result.changes)[uri]
      )
      assert.equal(updated, testCase.expected)
    })
  }
})
