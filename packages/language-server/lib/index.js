#!/usr/bin/env node

/**
 * @import {TextDocumentIdentifier} from 'vscode-languageserver'
 */

import {createLanguageService} from '@mdx-js/language-service'
import {
  createConnection,
  Range,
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
    completionProvider: {},
    definitionProvider: true,
    documentLinkProvider: {},
    executeCommandProvider: {
      commands: Object.keys(ls.commands).map((command) => `mdx.${command}`)
    },
    foldingRangeProvider: true,
    hoverProvider: true,
    referencesProvider: true
  }
}))
connection.onCompletion(
  withDocument((document, params) =>
    ls.provideCompletion(document, params.position)
  )
)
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

/**
 * @param {string} command
 * @returns {string}
 */
function unprefixCommand(command) {
  if (command.startsWith('mdx.')) {
    return command.slice(4)
  }

  return command
}

connection.onExecuteCommand(async (params) => {
  const command = unprefixCommand(params.command)
  switch (command) {
    case 'toggleDelete':
    case 'toggleEmphasis':
    case 'toggleInlineCode':
    case 'toggleStrong': {
      if (!params.arguments) {
        return
      }

      const [uri, range] = params.arguments
      if (!Range.is(range)) {
        return
      }

      const document = documents.get(uri)
      if (!document) {
        return
      }

      const edit = ls.commands[command](document, range)
      await connection.workspace.applyEdit(edit)
    }
  }
})

connection.listen()
