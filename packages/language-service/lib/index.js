/**
 * @import {Event, Extension} from 'micromark-util-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 * @import {
 *   CompletionItem,
 *   DefinitionLink,
 *   DocumentLink,
 *   FoldingRange,
 *   Hover,
 *   Location,
 *   Position,
 *   Range,
 *   WorkspaceEdit
 * } from 'vscode-languageserver-types'
 */

import {mdxExpression} from 'micromark-extension-mdx-expression'
import {mdxJsx} from 'micromark-extension-mdx-jsx'
import {mdxMd} from 'micromark-extension-mdx-md'
import {mdxjsEsm} from 'micromark-extension-mdxjs-esm'

import {toggleDelete} from './commands/toggle-delete.js'
import {toggleEmphasis} from './commands/toggle-emphasis.js'
import {toggleInlineCode} from './commands/toggle-inline-code.js'
import {toggleStrong} from './commands/toggle-strong.js'
import {provideCompletion} from './features/completion.js'
import {provideDefinition} from './features/definition.js'
import {provideDocumentLinks} from './features/document-links.js'
import {provideFoldingRanges} from './features/folding-ranges.js'
import {provideHover} from './features/hover.js'
import {provideReferences} from './features/references.js'
import {acorn} from './util/acorn.js'
import {parseDocument} from './util/micromark.js'

/**
 * @typedef MdxLanguageServiceCommands
 * @property {(document: TextDocument, range: Range) => WorkspaceEdit} toggleDelete
 * @property {(document: TextDocument, range: Range) => WorkspaceEdit} toggleEmphasis
 * @property {(document: TextDocument, range: Range) => WorkspaceEdit} toggleInlineCode
 * @property {(document: TextDocument, range: Range) => WorkspaceEdit} toggleStrong
 */

/**
 * @typedef MdxLanguageService
 * @property {MdxLanguageServiceCommands} commands
 * @property {(document: TextDocument, position: Position) => CompletionItem[]} provideCompletion
 * @property {(document: TextDocument, position: Position) => DefinitionLink[]} provideDefinition
 * @property {(document: TextDocument) => DocumentLink[]} provideDocumentLinks
 * @property {(document: TextDocument) => FoldingRange[]} provideFoldingRanges
 * @property {(document: TextDocument, position: Position) => Hover | undefined} provideHover
 * @property {(document: TextDocument, position: Position) => Location[]} provideReferences
 * @property {(extensions: Extension[]) => undefined} setExtensions
 */

/**
 * @returns {MdxLanguageService}
 */
export function createLanguageService() {
  /** @type {WeakMap<TextDocument, {version: number, events: Event[]}>} */
  let eventMap = new WeakMap()

  /** @type {Extension[]} */
  let micromarkExtensions = []

  /**
   * @template {unknown[]} Params
   * @template Returns
   * @param {(document: TextDocument, events: Event[], ...params: Params) => Returns} fn
   * @returns {(document: TextDocument, ...params: Params) => Returns}
   */
  function withEvents(fn) {
    return (document, ...params) => {
      let state = eventMap.get(document)

      if (state?.version !== document.version) {
        const text = document.getText()
        state = {
          version: document.version,
          events: parseDocument(text, [
            [
              mdxExpression({acorn}),
              mdxJsx({acorn}),
              mdxMd(),
              mdxjsEsm({acorn}),
              ...micromarkExtensions
            ],
            [mdxMd(), ...micromarkExtensions]
          ])
        }

        eventMap.set(document, state)
      }

      return fn(document, state.events, ...params)
    }
  }

  return {
    commands: {
      toggleDelete: withEvents(toggleDelete),
      toggleEmphasis: withEvents(toggleEmphasis),
      toggleInlineCode: withEvents(toggleInlineCode),
      toggleStrong: withEvents(toggleStrong)
    },
    provideCompletion: withEvents(provideCompletion),
    provideDefinition: withEvents(provideDefinition),
    provideDocumentLinks: withEvents(provideDocumentLinks),
    provideFoldingRanges: withEvents(provideFoldingRanges),
    provideHover: withEvents(provideHover),
    provideReferences: withEvents(provideReferences),
    setExtensions(extensions) {
      micromarkExtensions = extensions
      eventMap = new WeakMap()
    }
  }
}
