import {TextDocument} from 'vscode-languageserver-textdocument'

/**
 * @param {string} uri
 * @param {string[]} lines
 * @returns {TextDocument}
 */
export function create(uri, lines) {
  return TextDocument.create(uri, 'mdx', 1, lines.join('\n'))
}
