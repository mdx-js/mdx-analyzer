/**
 * @import {Event, Token} from 'micromark-util-types'
 * @import {DefinitionLink, Position} from 'vscode-languageserver-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 */

import {nonNull} from '../util/misc.js'
import {contains, toRange} from '../util/position.js'

/**
 * @param {TextDocument} document
 * @param {Event[]} events
 * @param {Position} position
 * @returns {DefinitionLink[]}
 */
export function doDefinition(document, events, position) {
  /** @type {Map<string, [definition: Token, definitionLabel: Token]>} */
  const definitions = new Map()

  /** @type {Token | undefined} */
  let currentDefinition

  /** @type {Token | undefined} */
  let origin

  /** @type {Token | undefined} */
  let labelText

  for (const [event, token] of events) {
    if (event === 'exit') {
      if (token.type === 'link' || token.type === 'image') {
        origin ??= labelText
        labelText = undefined
      }
      continue
    }

    if (token.type === 'labelText') {
      if (contains(token, position)) {
        labelText = token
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
        origin = token
      }
      continue
    }
  }

  if (!origin) {
    return []
  }

  const originSelectionRange = toRange(origin)
  const referenceString = document.getText(originSelectionRange).toLowerCase()
  const definition = definitions.get(referenceString)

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
