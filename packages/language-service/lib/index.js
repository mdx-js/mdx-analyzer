/**
 * @import {Event, Extension} from 'micromark-util-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 * @import {
 *   CompletionItem,
 *   DefinitionLink,
 *   DocumentLink,
 *   DocumentSymbol,
 *   FoldingRange,
 *   Hover,
 *   Location,
 *   Position,
 *   Range,
 *   WorkspaceEdit
 * } from 'vscode-languageserver-types'
 * @import {LanguageServiceContext, Promisable} from './util/types.js'
 */

import {toggleDelete} from './commands/toggle-delete.js'
import {toggleEmphasis} from './commands/toggle-emphasis.js'
import {toggleInlineCode} from './commands/toggle-inline-code.js'
import {toggleStrong} from './commands/toggle-strong.js'
import {provideCompletion} from './features/completion.js'
import {provideDefinition} from './features/definition.js'
import {provideDocumentLinks} from './features/document-links.js'
import {provideDocumentSymbol} from './features/document-symbol.js'
import {provideFoldingRanges} from './features/folding-ranges.js'
import {provideHover} from './features/hover.js'
import {provideReferences} from './features/references.js'
import {parseDocument} from './util/micromark.js'

/**
 * @typedef FileEntry
 *   Metadata about a file.
 * @property {string} name
 *   The file name.
 * @property {boolean} isDirectory
 *   Whether or not a file is a directory.
 */

/**
 * @typedef FileContent
 *   Metadata about a file.
 * @property {string} [gettext]
 *   The text content of the file.
 * @property {string} [languageId]
 *   The language ID of the file according to the client.
 */

/**
 * @typedef MdxLanguageServiceOptions
 *   Options for creating an MDX language service.
 * @property {(directory: string) => Promisable<FileEntry[]>} readDirectory
 *   Read the contents of a given directory
 * @property {(uri: string) => Promisable<TextDocument | undefined>} readFile
 *   Read the contents of a given directory
 */

/**
 * @typedef MdxLanguageServiceCommands
 *   LSP-based
 *   [commands](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#workspace_executeCommand)
 *   to execute on a markdown document.
 * @property {(document: TextDocument, range: Range) => WorkspaceEdit | undefined} toggleDelete
 *   Toggle GFM ~~delete~~ syntax.
 * @property {(document: TextDocument, range: Range) => WorkspaceEdit | undefined} toggleEmphasis
 *   Toggle markdown *emphasis* syntax.
 * @property {(document: TextDocument, range: Range) => WorkspaceEdit | undefined} toggleInlineCode
 *   Toggle markdown `inline code` syntax.
 * @property {(document: TextDocument, range: Range) => WorkspaceEdit | undefined} toggleStrong
 *   Toggle markdown **strong** syntax.
 */

/**
 * @typedef MdxLanguageService
 *   An LSP-based language service for MDX documents.
 * @property {MdxLanguageServiceCommands} commands
 *   LSP-based
 *   [commands](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#workspace_executeCommand)
 *   to execute on a markdown document.
 * @property {(document: TextDocument, position: Position) => Promise<CompletionItem[]> | undefined}
 *     provideCompletion
 *   Provide LSP
 *   [completions](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_completion)
 *   for a text document at the given position.
 * @property {(document: TextDocument, position: Position) => Promise<DefinitionLink[]> | undefined}
 *     provideDefinition
 *   Provide LSP
 *   [definitions](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_definition)
 *   for a text document at the given position.
 * @property {(document: TextDocument) => DocumentLink[] | undefined} provideDocumentLinks
 *   Provide LSP
 *   [document links](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_documentLink)
 *   for a text document.
 * @property {(document: TextDocument) => DocumentSymbol[] | undefined} provideDocumentSymbol
 *   Provide LSP
 *   [document symbols](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_documentSymbol)
 *   for a text document.
 * @property {(document: TextDocument) => FoldingRange[] | undefined} provideFoldingRanges
 *   Provide LSP
 *   [folding ranges](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_foldingRange)
 *   for a text document at the given position.
 * @property {(document: TextDocument, position: Position) => Hover | undefined} provideHover
 *   Provide LSP
 *   [hover information](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_hover)
 *   for a text document at the given position.
 * @property {(document: TextDocument, position: Position) => Location[] | undefined}
 *     provideReferences
 *   Provide LSP
 *   [references](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_references)
 *   for a text document at the given position.
 * @property {(extensions: Extension[]) => undefined} setExtensions
 *   Update the micromark extension of the language service.
 */

/**
 * Create an MDX language service.
 *
 * The language service provides an LSP-compatible API. Internally it caches
 * micromark events between requests.
 *
 * @param {MdxLanguageServiceOptions} options
 *   Options for creating the language service.
 * @returns {MdxLanguageService}
 *   The language service that was created.
 */
export function createLanguageService(options) {
  /** @type {WeakMap<TextDocument, {version: number, events: Event[]}>} */
  let eventMap = new WeakMap()

  /** @type {Extension[]} */
  let micromarkExtensions = []

  /**
   * Parse and cache micromark events of a text document.
   *
   * @param {TextDocument} document
   *   The document for which to cache micromark events.
   * @returns {Event[] | undefined}
   *   The resulting micromark events, or none if the input is no markdown document.
   */
  function cacheEvents(document) {
    let state = eventMap.get(document)

    if (state?.version !== document.version) {
      const events = parseDocument(document, micromarkExtensions)
      if (!events) {
        return
      }

      state = {
        version: document.version,
        events
      }

      eventMap.set(document, state)
    }

    return state.events
  }

  /**
   * Wrap a function that accepts a text document, so it uses cached micromark
   * events.
   *
   * @template {unknown[]} Params
   *   The function arguments.
   * @template Returns
   *   The return value.
   * @param {(document: TextDocument, events: Event[], ...params: Params) => Returns} fn
   *   The function to wrap, which accepts a text document and events.
   * @returns {(document: TextDocument, ...params: Params) => Returns | undefined}
   *   A function that doesn’t need events.
   */
  function withEvents(fn) {
    return (document, ...params) => {
      const events = cacheEvents(document)
      if (events) {
        return fn(document, events, ...params)
      }
    }
  }

  /** @type {LanguageServiceContext} */
  const context = {
    ...options,
    parseDocument: cacheEvents
  }

  /**
   * Wrap a function that accepts a text document, so it receives options as its first argument.
   *
   * @template {unknown[]} Params
   *   The function arguments.
   * @template Returns
   *   The return value.
   * @param {(options: LanguageServiceContext, ...params: Params) => Returns} fn
   *   The function to wrap, which accepts a text document and events.
   * @returns {(...params: Params) => Returns}
   *   A function that doesn’t need events.
   */
  function withContext(fn) {
    return (...params) => fn(context, ...params)
  }

  return {
    commands: {
      toggleDelete: withEvents(toggleDelete),
      toggleEmphasis: withEvents(toggleEmphasis),
      toggleInlineCode: withEvents(toggleInlineCode),
      toggleStrong: withEvents(toggleStrong)
    },
    provideCompletion: withEvents(withContext(provideCompletion)),
    provideDefinition: withEvents(withContext(provideDefinition)),
    provideDocumentLinks: withEvents(provideDocumentLinks),
    provideDocumentSymbol: withEvents(provideDocumentSymbol),
    provideFoldingRanges: withEvents(provideFoldingRanges),
    provideHover: withEvents(provideHover),
    provideReferences: withEvents(provideReferences),
    setExtensions(extensions) {
      micromarkExtensions = extensions
      eventMap = new WeakMap()
    }
  }
}
