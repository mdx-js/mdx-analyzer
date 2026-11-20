/**
 * @import {Event} from 'micromark-util-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 */
import {createTextDocument} from '../lib/index.js'

const m = createTextDocument()

/**
 * @param {string} uri
 * @param {string[]} lines
 * @returns {[TextDocument, Event[]]}
 */
export function create(uri, lines) {
  const document = m.create(uri, 'mdx', 1, lines.join('\n'))
  return [document, m.getEvents(document)]
}
