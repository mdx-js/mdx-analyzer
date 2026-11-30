/**
 * @import {LanguageServerHandle} from '@volar/test-utils'
 * @import {RegistrationParams} from 'vscode-languageserver-protocol'
 */
import assert from 'node:assert/strict'
import {afterEach, beforeEach, test} from 'node:test'

import {createServer, fixtureUri} from './utils.js'

/** @type {LanguageServerHandle} */
let serverHandle

beforeEach(() => {
  serverHandle = createServer()
})

afterEach(() => {
  serverHandle.connection.dispose()
})

test('initialize', async () => {
  const {serverInfo, ...initializeResponse} = await serverHandle.initialize(
    fixtureUri('node16'),
    {}
  )
  assert.deepEqual(initializeResponse, {
    capabilities: {
      codeActionProvider: {
        codeActionKinds: [
          'source.organizeLinkDefinitions',
          'quickfix',
          'refactor'
        ],
        resolveProvider: true
      },
      completionProvider: {
        triggerCharacters: ['.', '/', '#']
      },
      definitionProvider: true,
      documentHighlightProvider: true,
      documentLinkProvider: {
        resolveProvider: true
      },
      documentSymbolProvider: true,
      executeCommandProvider: {
        commands: [
          'mdx.toggleDelete',
          'mdx.toggleEmphasis',
          'mdx.toggleInlineCode',
          'mdx.toggleStrong'
        ]
      },
      experimental: {
        documentDropEditsProvider: true,
        fileReferencesProvider: true,
        fileRenameEditsProvider: true
      },
      foldingRangeProvider: true,
      hoverProvider: true,
      referencesProvider: true,
      renameProvider: {
        prepareProvider: true
      },
      selectionRangeProvider: true,
      textDocumentSync: 2,
      workspace: {
        workspaceFolders: {
          changeNotifications: true,
          supported: true
        }
      },
      workspaceSymbolProvider: {}
    }
  })
})

test('register a watcher for MDX files', {timeout: 10_000}, async () => {
  /** @type {Promise<RegistrationParams>} */
  const registration = new Promise((resolve) => {
    serverHandle.connection.onRequest('client/registerCapability', resolve)
  })

  await serverHandle.initialize(
    fixtureUri('node16'),
    {},
    {
      workspace: {didChangeWatchedFiles: {dynamicRegistration: true}}
    }
  )

  const [watcher] = (await registration).registrations
  assert.equal(watcher.method, 'workspace/didChangeWatchedFiles')
  assert.deepEqual(watcher.registerOptions, {
    watchers: [{globPattern: '**/*.mdx'}]
  })
})
