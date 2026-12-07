/**
 * @import {Event} from 'micromark-util-types'
 * @import {DocumentLink} from 'vscode-languageserver-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 */

import {toRange} from '../util/position.js'

/**
 * Provide LSP document links for a text document.
 *
 * @param {TextDocument} document
 *   The text document to provide document links for.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @returns {DocumentLink[]}
 *   LSP document links for the entire document.
 */
export function provideDocumentLinks(document, events) {
  /** @type {DocumentLink[]} */
  const documentLinks = []

  for (const [event, token] of events) {
    if (event === 'exit') {
      continue
    }

    if (
      token.type === 'definitionDestinationString' ||
      token.type === 'resourceDestinationString'
    ) {
      const range = toRange(token)
      const text = document.getText(range)
      const target = String(new URL(decodeURI(text), document.uri))

      documentLinks.push({range, target})
    }
  }

  return documentLinks
}
