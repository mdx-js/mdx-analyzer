/**
 * @import {Range} from 'vscode-languageserver-types'
 * @import {FileEntry, MdxLanguageService} from '@mdx-js/language-service'
 */

import {Volume} from '@jsonjoy.com/fs-node'
import {TextDocument} from 'vscode-languageserver-textdocument'

import {createLanguageService} from '../lib/index.js'

/**
 * @typedef ToggleTestCase
 * @property {string} input
 * @property {string} expected
 * @property {Range} range
 */

/**
 * Create a text document from text lines.
 *
 * @param {string} uri
 *   The URI of the document.
 * @param {string[]} lines
 *   The lines, which will be joined using `\n`.
 * @returns {TextDocument}
 *   A text document with version 1.
 */
export function create(uri, lines) {
  return TextDocument.create(uri, 'mdx', 1, lines.join('\n'))
}

/**
 * Create an empty LSP range at a given position.
 *
 * @param {number} line
 *   The 0-based line number of the position.
 * @param {number} character
 *   The 0-based line number of the position.
 * @returns {Range}
 *   The empty LSP range.
 */
export function emptyRange(line, character) {
  return {start: {line, character}, end: {line, character}}
}

/**
 * Create a language service with preconfigured a file system.
 *
 * @param {Record<string, string>} [files]
 *   A mapping of files on the virtual file system.
 * @returns {MdxLanguageService}
 *   A language service for testing purposes.
 */
export function createTestService(files = {}) {
  const vol = Volume.fromJSON(files)

  return createLanguageService({
    readDirectory(uri) {
      /** @type {FileEntry[]} */
      const result = []

      try {
        for (const dir of vol.readdirSync(new URL(uri), {
          withFileTypes: true
        })) {
          if (typeof dir === 'string') {
            continue
          }

          if (Buffer.isBuffer(dir)) {
            continue
          }

          result.push({name: String(dir.name), isDirectory: dir.isDirectory()})
        }
      } catch {
        // Do nothing
      }

      return result
    },
    readFile(uri) {
      try {
        const content = vol.readFileSync(new URL(uri), 'utf8')
        if (!content) {
          return
        }

        const languageId = uri.endsWith('.mdx')
          ? 'mdx'
          : uri.endsWith('.md')
            ? 'markdown'
            : 'plaintext'
        return TextDocument.create(uri, languageId, 1, String(content))
      } catch {
        // Do nothing
      }
    }
  })
}
