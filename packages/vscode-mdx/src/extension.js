/**
 * @import {FileEntry} from '@mdx-js/language-service'
 * @import {ExtensionAPI} from '@typescript/native/vscode'
 * @import {Disposable, ExtensionContext} from 'vscode'
 * @import {
 *   ExecuteCommandSignature,
 *   TextDocumentIdentifier,
 *   TextDocumentItem
 * } from 'vscode-languageclient';
 */

// eslint-disable-next-line import-x/no-extraneous-dependencies, n/no-extraneous-import
import pkg from '@mdx-js/content-mapper/package.json' with {type: 'json'}
import {
  extensions,
  FileType,
  ProgressLocation,
  Uri,
  window,
  workspace
} from 'vscode'
import {LanguageClient, TransportKind} from 'vscode-languageclient/node'

/**
 * @type {LanguageClient}
 */
let client

/**
 * @param {ExtensionContext} context
 *   The extension context as given by VSCode.
 * @returns {Promise<undefined>}
 */
async function registerContentMapper(context) {
  /** @type {Disposable | undefined} */
  let contentMapper

  const unregister = () => {
    contentMapper?.dispose()
  }

  const register = async () => {
    const extension = extensions.getExtension('typescriptteam.native-preview')

    if (!extension) {
      unregister()
      return
    }

    if (contentMapper) {
      return
    }

    /** @type {ExtensionAPI | undefined} */
    const api = await extension.activate()

    if (!api) {
      return
    }

    const {name, typescript, version} = pkg

    contentMapper = api.registerContentMappers(context.extension.id, [
      {
        extensions: typescript.contentMapper.extensions,
        inferredProjectContribution: {
          manifest: {
            ...typescript.contentMapper,
            name,
            version,
            exec: [
              process.execPath,
              context.asAbsolutePath('dist/mdx-content-mapper.js')
            ],
            cwd: extension.extensionUri
          },
          options: {
            remarkPlugins: [
              context.asAbsolutePath('dist/remark-frontmatter.js'),
              context.asAbsolutePath('dist/remark-gfm.js')
            ]
          }
        }
      }
    ])
  }

  context.subscriptions.push({dispose: unregister})
  extensions.onDidChange(register)
  await register()
}

/**
 * Activate the extension.
 *
 * @param {ExtensionContext} context
 *   The extension context as given by VSCode.
 * @returns {Promise<undefined>}
 */
export async function activate(context) {
  await registerContentMapper(context)

  client = new LanguageClient(
    'MDX',
    {
      module: context.asAbsolutePath('dist/mdx-language-server.js'),
      transport: TransportKind.ipc
    },
    {
      documentSelector: [{language: 'mdx'}],
      markdown: {
        isTrusted: true,
        supportHtml: true
      },
      middleware: {executeCommand}
    }
  )

  client.onRequest(
    'mdx/fs/readDirectory',

    /**
     * Read a directory in a workspace.
     *
     * @param {TextDocumentIdentifier} identifier
     *   The identifier that represents the directory to read.
     */
    ({uri}) =>
      workspace.fs.readDirectory(Uri.parse(uri)).then(
        (entries) =>
          entries.map(
            ([name, fileType]) =>
              /** @satisfies {FileEntry} */ ({
                name,
                isDirectory: fileType === FileType.Directory
              })
          ),
        () => []
      )
  )

  client.onRequest(
    'mdx/fs/readFile',

    /**
     * Read a directory in a workspace.
     *
     * @param {TextDocumentIdentifier} identifier
     *   The identifier that represents the file content to read.
     * @returns {Promise<TextDocumentItem | null>}
     *   A text document item that includes the language ID and text content.
     */
    async ({uri}) => {
      try {
        const doc = await workspace.openTextDocument(Uri.parse(uri))
        return {
          languageId: doc.languageId,
          text: doc.getText(),
          uri: String(doc.uri),
          version: doc.version
        }
      } catch {
        return null
      }
    }
  )

  tryRestartServer()

  context.subscriptions.push(
    workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration('mdx.server.enable')) {
        tryRestartServer()
      }
    })
  )

  /**
   * Stop the language server. Then restart it if the config enables it.
   */
  async function tryRestartServer() {
    await stopServer()
    if (workspace.getConfiguration('mdx').get('server.enable')) {
      await startServer()
    }
  }
}

/**
 * Deactivate the extension.
 */
export async function deactivate() {
  await stopServer()
}

/**
 * Stop the server if necessary and dispose the global disposable.
 */
async function stopServer() {
  if (client?.needsStop()) {
    await client.stop()
  }
}

/**
 * Start the language server and client integrations.
 */
async function startServer() {
  if (client.needsStart()) {
    await window.withProgress(
      {
        location: ProgressLocation.Window,
        title: 'Starting MDX Language Server…'
      },
      async () => {
        await client.start()
      }
    )
  }
}

// eslint-disable-next-line jsdoc/require-returns-check
/**
 * Execute a command with correct arguments.
 *
 * @param {string} command
 *   The name of the command to execute.
 * @param {unknown[]} args
 *   The original arguments passed to the command.
 * @param {ExecuteCommandSignature} next
 *   The next middleware to execute.
 * @returns {unknown}
 *   The command result.
 */
function executeCommand(command, args, next) {
  switch (command) {
    case 'mdx.toggleDelete':
    case 'mdx.toggleEmphasis':
    case 'mdx.toggleInlineCode':
    case 'mdx.toggleStrong': {
      const editor = window.activeTextEditor
      if (!editor) {
        return
      }

      return next(command, [
        String(editor.document.uri),
        client.code2ProtocolConverter.asRange(editor.selection)
      ])
    }

    default:
      return next(command, args)
  }
}
