#!/usr/bin/env node

/**
 * @import {Extension} from 'micromark-util-types'
 * @import {TextDocumentIdentifier, TextDocumentItem} from 'vscode-languageserver'
 */

import {createLanguageService} from '@mdx-js/language-service'
import {directive} from 'micromark-extension-directive'
import {frontmatter} from 'micromark-extension-frontmatter'
import {gfmAutolinkLiteral} from 'micromark-extension-gfm-autolink-literal'
import {gfmFootnote} from 'micromark-extension-gfm-footnote'
import {gfmStrikethrough} from 'micromark-extension-gfm-strikethrough'
import {gfmTable} from 'micromark-extension-gfm-table'
import {gfmTaskListItem} from 'micromark-extension-gfm-task-list-item'
import {math} from 'micromark-extension-math'
import {
  createConnection,
  DidChangeConfigurationNotification,
  Range,
  TextDocuments,
  TextDocumentSyncKind
} from 'vscode-languageserver/node'
import {TextDocument} from 'vscode-languageserver-textdocument'

import pkg from '../package.json' with {type: 'json'}
import {asRecord} from './utils.js'

process.title = 'mdx-language-server'

const connection = createConnection()
const ls = createLanguageService({
  readDirectory(uri) {
    return connection.sendRequest(
      'mdx/fs/readDirectory',
      /** @satisfies {TextDocumentIdentifier} */ ({uri})
    )
  },
  async readFile(uri) {
    const document = documents.get(uri)
    if (document) {
      return document
    }

    /** @type {TextDocumentItem | null} */
    const textDocumentItem = await connection.sendRequest(
      'mdx/fs/readFile',
      /** @satisfies {TextDocumentIdentifier} */ ({uri})
    )
    if (textDocumentItem) {
      return TextDocument.create(
        textDocumentItem.uri,
        textDocumentItem.languageId,
        textDocumentItem.version,
        textDocumentItem.text
      )
    }
  }
})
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
    completionProvider: {
      triggerCharacters: ['#', '.', '(']
    },
    definitionProvider: true,
    documentLinkProvider: {},
    documentSymbolProvider: {label: 'MDX'},
    executeCommandProvider: {
      commands: Object.keys(ls.commands).map((command) => `mdx.${command}`)
    },
    foldingRangeProvider: true,
    hoverProvider: true,
    referencesProvider: true
  }
}))

connection.onInitialized(async () => {
  await connection.client.register(DidChangeConfigurationNotification.type, {
    section: 'mdx'
  })
})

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
connection.onDocumentSymbol(withDocument(ls.provideDocumentSymbol))
connection.onFoldingRanges(withDocument(ls.provideFoldingRanges))
connection.onHover(
  withDocument((document, params) => ls.provideHover(document, params.position))
)
connection.onReferences(
  withDocument((document, params) =>
    ls.provideReferences(document, params.position)
  )
)

connection.onDidChangeConfiguration((params) => {
  const extensionsConfig = asRecord(params.settings?.mdx?.extensions)

  /** @type {Extension[]} */
  const extensions = []
  if (extensionsConfig.directive === true) {
    extensions.push(directive())
  }
  if (extensionsConfig.frontmatter !== false) {
    extensions.push(frontmatter(['toml', 'yaml']))
  }
  if (extensionsConfig.gfm !== false) {
    extensions.push(
      gfmAutolinkLiteral(),
      gfmFootnote(),
      gfmStrikethrough(),
      gfmTable(),
      gfmTaskListItem()
    )
  }
  if (extensionsConfig.math === true) {
    extensions.push(math())
  }

  ls.setExtensions(extensions)
})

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
      if (edit) {
        await connection.workspace.applyEdit(edit)
      }
    }
  }
})

connection.listen()
