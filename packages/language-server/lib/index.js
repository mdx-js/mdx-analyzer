#!/usr/bin/env node

/**
 * @import {Event} from 'micromark-util-types'
 * @import {TextDocumentIdentifier} from 'vscode-languageserver'
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 */

import {
  createTextDocument,
  doFoldingRanges,
  doHover
} from '@mdx-js/language-service'
import {
  createConnection,
  TextDocuments,
  TextDocumentSyncKind
} from 'vscode-languageserver/node'

process.title = 'mdx-language-server'

const connection = createConnection()
const micromarkDocuments = createTextDocument()
const documents = new TextDocuments(micromarkDocuments)
documents.listen(connection)

/**
 * @template {{textDocument: TextDocumentIdentifier}} Params
 * @template Returns
 * @param {(document: TextDocument, events: Event[], params: Params) => Returns} fn
 * @returns {(params: Params) => Returns | undefined}
 */
function withDocument(fn) {
  return (params) => {
    const document = documents.get(params.textDocument.uri)
    if (!document) {
      return
    }

    const events = micromarkDocuments.getEvents(document)

    return fn(document, events, params)
  }
}

connection.onInitialize((params) => {
  const asd = params.capabilities
  return {
    capabilities: {
      textDocumentSync: TextDocumentSyncKind.Incremental,
      foldingRangeProvider: true,
      hoverProvider: true
    }
  }
})

connection.onDidChangeConfiguration((params) => {
  console.log(params.settings)
})

connection.onHover(
  withDocument((document, event, params) =>
    doHover(document, event, params.position)
  )
)

connection.onFoldingRanges(withDocument(doFoldingRanges))

connection.listen()
