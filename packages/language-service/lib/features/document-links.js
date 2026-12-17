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
      token.type === 'literalAutolink' ||
      token.type === 'resourceDestinationString'
    ) {
      const range = toRange(token)
      const text = document.getText(range)
      const uri = decodeURI(text)

      /** @type {URL} */
      let target
      try {
        target = new URL(uri)
      } catch {
        target = new URL(uri, document.uri)
        target.search = ''
        target.hash = ''
      }

      documentLinks.push({range, target: String(target)})
    }
  }

  return documentLinks
}
