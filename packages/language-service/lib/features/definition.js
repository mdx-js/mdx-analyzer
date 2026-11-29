/**
 * @import {Event, Token} from 'micromark-util-types'
 * @import {DefinitionLink, Position, Range} from 'vscode-languageserver-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 */

import GithubSlugger from 'github-slugger'

import {nonNull} from '../util/misc.js'
import {contains, toRange} from '../util/position.js'

/**
 * @param {TextDocument} document
 * @param {Event[]} events
 * @param {Position} position
 * @returns {DefinitionLink[]}
 */
export function provideDefinition(document, events, position) {
  const slugger = new GithubSlugger()

  /** @type {Map<string, [definition: Token, definitionLabel: Token]>} */
  const definitions = new Map()

  let isReference = false

  /** @type {Map<string, Token>} */
  const headingMap = new Map()

  /** @type {Token | undefined} */
  let currentDefinition

  /** @type {Range | undefined} */
  let originSelectionRange

  /** @type {Token | undefined} */
  let labelText

  /** @type {string | undefined} */
  let atxHeadingText = ''

  for (const [event, token] of events) {
    if (event === 'exit') {
      if (token.type === 'link' || token.type === 'image') {
        if (!originSelectionRange && labelText) {
          originSelectionRange = toRange(labelText)
        }
        labelText = undefined
        continue
      }

      if (
        token.type === 'atxHeadingText' ||
        token.type === 'setextHeadingText'
      ) {
        const slug = slugger.slug(nonNull(atxHeadingText))
        headingMap.set(slug, token)
        atxHeadingText = undefined
        continue
      }
      continue
    }

    if (token.type === 'atxHeadingText' || token.type === 'setextHeadingText') {
      atxHeadingText = ''
      continue
    }

    if (token.type === 'data') {
      if (atxHeadingText != null) {
        atxHeadingText += document.getText(toRange(token))
      }
      continue
    }

    if (token.type === 'labelText') {
      if (contains(token, position)) {
        labelText = token
        isReference = true
      }
      continue
    }

    if (token.type === 'definition') {
      currentDefinition = token
      continue
    }

    if (token.type === 'definitionLabelString') {
      const value = document.getText(toRange(token)).toLowerCase()
      if (!definitions.has(value)) {
        definitions.set(value, [nonNull(currentDefinition), token])
      }

      currentDefinition = undefined
      continue
    }

    if (token.type === 'referenceString') {
      if (contains(token, position)) {
        originSelectionRange = toRange(token)
        isReference = true
      }
      continue
    }

    if (token.type === 'resourceDestinationString') {
      if (contains(token, position)) {
        originSelectionRange = toRange(token)
      }
      continue
    }
  }

  if (!originSelectionRange) {
    return []
  }

  const originSelectionText = document.getText(originSelectionRange)

  if (isReference) {
    const definition = definitions.get(originSelectionText.toLowerCase())

    if (!definition) {
      return []
    }

    return [
      {
        originSelectionRange,
        targetUri: document.uri,
        targetRange: toRange(definition[0]),
        targetSelectionRange: toRange(definition[1])
      }
    ]
  }

  const text = originSelectionText

  if (!text.startsWith('#')) {
    return []
  }

  const headingToken = headingMap.get(text.slice(1))

  if (!headingToken) {
    return []
  }

  const headingRange = toRange(headingToken)

  return [
    {
      originSelectionRange,
      targetUri: document.uri,
      targetRange: headingRange,
      targetSelectionRange: headingRange
    }
  ]
}
