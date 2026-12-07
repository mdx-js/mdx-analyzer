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

import pkg from '../package.json' with {type: 'json'}

process.title = 'mdx-language-server'

const connection = createConnection()
const ls = createLanguageService()
const documents = new TextDocuments(TextDocument)
documents.listen(connection)

/**
 * Turn a function that accepts a text document into one that accepts a
 * text document identifier.
 *
 * @template {{textDocument: TextDocumentIdentifier}} Params
 *   The LSP request params that include a text document identifier.
 * @template Returns
 *   The function return type.
 * @param {(document: TextDocument, params: Params) => Returns} fn
 *   The unwrapped function.
 * @returns {(params: Params) => Returns | undefined}
 *   The wrapped function.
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
  serverInfo: {
    name: pkg.version,
    version: pkg.version
  },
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
 * Remove the `mdx.` prefix from a command.
 *
 * @param {string} command
 *   The command to unprefix.
 * @returns {string}
 *   The unprefixed command.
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
