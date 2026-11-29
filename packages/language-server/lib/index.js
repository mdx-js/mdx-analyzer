#!/usr/bin/env node

/**
 * @import {TextDocumentIdentifier} from 'vscode-languageserver'
 */

import {createLanguageService} from '@mdx-js/language-service'
import {
  createConnection,
  TextDocuments,
  TextDocumentSyncKind
} from 'vscode-languageserver/node'
import {TextDocument} from 'vscode-languageserver-textdocument'

process.title = 'mdx-language-server'

const connection = createConnection()
const ls = createLanguageService()
const documents = new TextDocuments(TextDocument)
documents.listen(connection)

/**
 * @template {{textDocument: TextDocumentIdentifier}} Params
 * @template Returns
 * @param {(document: TextDocument, params: Params) => Returns} fn
 * @returns {(params: Params) => Returns | undefined}
 */
function withDocument(fn) {
  return (params) => {
    const document = documents.get(params.textDocument.uri)

    if (!document) {
      return
    }

    return fn(document, params)
  }
}

connection.onInitialize(() => ({
  capabilities: {
    textDocumentSync: TextDocumentSyncKind.Incremental,
    definitionProvider: true,
    documentLinkProvider: {},
    foldingRangeProvider: true,
    hoverProvider: true,
    referencesProvider: true
  }
}))

connection.onDefinition(
  withDocument((document, params) =>
    ls.provideDefinition(document, params.position)
  )
)
connection.onDocumentLinks(withDocument(ls.provideDocumentLinks))
connection.onFoldingRanges(withDocument(ls.provideFoldingRanges))
connection.onHover(
  withDocument((document, params) => ls.provideHover(document, params.position))
)
connection.onReferences(
  withDocument((document, params) =>
    ls.provideReferences(document, params.position)
  )
)

connection.listen()
