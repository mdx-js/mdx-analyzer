#!/usr/bin/env node

/**
 * @import {Event} from 'micromark-util-types'
 * @import {TextDocumentIdentifier} from 'vscode-languageserver'
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 */

import {
  createTextDocument,
  provideDefinition,
  provideDocumentLinks,
  provideFoldingRanges,
  provideHover,
  provideReferences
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
      definitionProvider: true,
      documentLinkProvider: true,
      foldingRangeProvider: true,
      hoverProvider: true,
      referencesProvider: true
    }
  }
})

connection.onDidChangeConfiguration((params) => {
  console.log(params.settings)
})

connection.onDefinition(
  withDocument((document, events, params) =>
    provideDefinition(document, events, params.position)
  )
)
connection.onDocumentLinks(withDocument(provideDocumentLinks))
connection.onFoldingRanges(withDocument(provideFoldingRanges))
connection.onHover(
  withDocument((document, events, params) =>
    provideHover(document, events, params.position)
  )
)
connection.onReferences(
  withDocument((document, events, params) =>
    provideReferences(document, events, params.position)
  )
)

connection.listen()
