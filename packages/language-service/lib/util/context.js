/**
 * @import {Event, Token} from 'micromark-util-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 */

import GithubSlugger from 'github-slugger'

import {nonNull} from './misc.js'
import {toRange} from './position.js'

/**
 * @typedef HeadingTokens
 *   Tokens that represent a heading.
 * @property {Token} heading
 *   The token that contains the full heading.
 * @property {Token} headingText
 *   The token that contains the text of the heading.
 */

/**
 * @typedef DocumentHeadings
 *   A representation of all headings in a document.
 * @property {Map<string, HeadingTokens>} result
 *   A map that maps a heading slug to its relevant tokens.
 * @property {(event: 'enter' | 'exit', token: Token) => undefined} collect
 *   Collect information about document headings.
 * @property {(events: Event[]) => undefined} collectAll
 *   Collect all events from a micromark event array.
 */

/**
 * Create a document headings context.
 *
 * @param {TextDocument} document
 *   The text document to create a context for.
 * @returns {DocumentHeadings}
 *   The document headings object.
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

  /** @type {DocumentHeadings['collect']} */
  function collect(event, token) {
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

    if (token.type === 'atxHeadingText' || token.type === 'setextHeadingText') {
      headingTextToken = token
      headingText = ''
      return
    }

    if (token.type === 'data' && headingText != null) {
      headingText += document.getText(toRange(token))
    }
  }

  return {
    result,
    collect,
    collectAll(events) {
      for (const [event, token] of events) {
        collect(event, token)
      }
    }
  }
}

/**
 * @typedef DefinitionTokens
 *   Tokens that represent a definition.
 * @property {Token} definition
 *   The token that contains the full definition.
 * @property {Token} definitionLabel
 *   The token that contains the label of the definition.
 */

/**
 * @typedef DocumentReferences
 *   A representation of all definitions in a document.
 * @property {Map<string, DefinitionTokens>} result
 *   A map that maps a definition string to its relevant tokens.
 * @property {(event: 'enter' | 'exit', token: Token) => undefined} collect
 *   Collect information about document definitions.
 */

/**
 * Create a document definitions context.
 *
 * @param {TextDocument} document
 *   The text document to create a context for.
 * @returns {DocumentReferences}
 *   The document headings definitions.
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
