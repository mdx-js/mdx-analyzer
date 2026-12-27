/**
 * @import {FileEntry} from '@mdx-js/language-service'
 * @import {TextDocumentIdentifier, TextDocumentItem} from 'vscode-languageserver'
 */

import {RequestType} from 'vscode-languageserver'

export const fs = {
  /** @type {RequestType<TextDocumentIdentifier, FileEntry[], void>} */
  readDirectory: new RequestType('mdx/fs/readDirectory'),

  /** @type {RequestType<TextDocumentIdentifier, TextDocumentItem | null, void>} */
  readFile: new RequestType('mdx/fs/readFile')
}
