/**
 * @import {Token} from 'micromark-util-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 */

import GithubSlugger from 'github-slugger'

import {nonNull} from './misc.js'
import {toRange} from './position.js'

/**
 * @typedef HeadingTokens
 * @property {Token} heading
 * @property {Token} headingText
 */

/**
 * @typedef DocumentHeadings
 * @property {Map<string, HeadingTokens>} result
 * @property {(event: 'enter' | 'exit', token: Token) => undefined} collect
 */

/**
 * @param {TextDocument} document
 * @returns {DocumentHeadings}
 */
export function createDocumentHeadings(document) {
  const slugger = new GithubSlugger()

  /** @type {Map<string, HeadingTokens>} */
  const result = new Map()

  /** @type {string | undefined} */
  let headingText

  /** @type {Token | undefined} */
  let headingTextToken

  /** @type {Token | undefined} */
  let headingToken

  return {
    result,
    collect(event, token) {
      if (event === 'exit') {
        if (
          token.type === 'atxHeadingText' ||
          token.type === 'setextHeadingText'
        ) {
          const slug = slugger.slug(nonNull(headingText))
          result.set(slug, {
            heading: nonNull(headingToken),
            headingText: nonNull(headingTextToken)
          })
          headingText = undefined
        }
        return
      }

      if (token.type === 'atxHeading' || token.type === 'setextHeading') {
        headingToken = token
        return
      }

      if (
        token.type === 'atxHeadingText' ||
        token.type === 'setextHeadingText'
      ) {
        headingTextToken = token
        headingText = ''
        return
      }

      if (token.type === 'data' && headingText != null) {
        headingText += document.getText(toRange(token))
      }
    }
  }
}

/**
 * @typedef DefinitionTokens
 * @property {Token} definition
 * @property {Token} definitionLabel
 */

/**
 * @typedef DocumentReferences
 * @property {Map<string, DefinitionTokens>} result
 * @property {(event: 'enter' | 'exit', token: Token) => undefined} collect
 */

/**
 * @param {TextDocument} document
 * @returns {DocumentReferences}
 */
export function createDocumentDefinitions(document) {
  /** @type {Map<string, DefinitionTokens>} */
  const result = new Map()

  /** @type {Token | undefined} */
  let definitionToken

  return {
    result,
    collect(event, token) {
      if (event === 'exit') {
        return
      }

      if (token.type === 'definition') {
        definitionToken = token
        return
      }

      if (token.type === 'definitionLabelString') {
        const text = document.getText(toRange(token)).toLowerCase()

        if (!result.has(text)) {
          result.set(text, {
            definition: nonNull(definitionToken),
            definitionLabel: token
          })
        }
      }
    }
  }
}
