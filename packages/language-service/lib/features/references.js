/**
 * @import {Event, Token} from 'micromark-util-types'
 * @import {Location, Position} from 'vscode-languageserver-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 */

import {contains, toRange} from '../util/position.js'

/**
 * Provide LSP references for a text document.
 *
 * @param {TextDocument} document
 *   The text document to refrences for.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @param {Position} position
 *   The LSP position of the cursor.
 * @returns {Location[]}
 *   The matching references at the cursor.
 */
export function provideReferences(document, events, position) {
  /** @type {Location[]} */
  const references = []

  /** @type {Token[]} */
  const tokens = []
  let hasLabelText = false

  for (const [event, token] of events) {
    if (event === 'exit') {
      continue
    }

    if (token.type === 'labelText') {
      tokens.push(token)
      hasLabelText = true
      continue
    }

    if (token.type === 'referenceString') {
      if (hasLabelText) {
        tokens[tokens.length - 1] = token
      } else {
        tokens.push(token)
      }
      hasLabelText = false
      continue
    }

    if (token.type === 'definitionLabelString') {
      tokens.push(token)
      continue
    }
  }

  const selected = tokens.find((token) => contains(token, position))

  if (!selected) {
    return references
  }

  const needle = document.getText(toRange(selected)).toLowerCase()

  for (const token of tokens) {
    const range = toRange(token)
    const text = document.getText(range).toLowerCase()
    if (text === needle) {
      references.push({range, uri: document.uri})
    }
  }

  return references
}
