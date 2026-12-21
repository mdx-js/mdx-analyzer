/**
 * @import {Event, Token} from 'micromark-util-types'
 * @import {DocumentSymbol, Position, SymbolKind} from 'vscode-languageserver-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 */

import {nonNull} from '../util/misc.js'
import {toRange} from '../util/position.js'

/**
 * @typedef Section
 * @property {number} [depth]
 * @property {Token} heading
 * @property {Token} [headingText]
 */

/**
 * Update the end position of the last item in an array to the given position.
 *
 * This is applied to its children recursively.
 *
 * @param {DocumentSymbol[]} documentSymbols
 *   The documet symbols to patch.
 * @param {Position} position
 *   The new position to apply.
 */
function patchEndPosition(documentSymbols, position) {
  const lastSymbol = documentSymbols.at(-1)
  if (lastSymbol == null) {
    return
  }

  lastSymbol.range.end = position

  if (lastSymbol.children) {
    patchEndPosition(lastSymbol.children, position)
  }
}

/**
 * Append a document symbol representing a markdown heading to an array of nested document symbols.
 *
 * @param {DocumentSymbol[]} documentSymbols
 *   The current state of document symbols.
 * @param {Map<DocumentSymbol, number>} symbolDepths
 *   A map that maps a document symbol for a markdown heading to the heading depth.
 * @param {DocumentSymbol} newSymbol
 *   The symbol to append.
 */
function appendDocumentSymbol(documentSymbols, symbolDepths, newSymbol) {
  const newSymbolDepth = symbolDepths.get(newSymbol)
  if (newSymbolDepth == null) {
    return
  }

  const lastSymbol = documentSymbols.at(-1)

  if (lastSymbol == null) {
    documentSymbols.push(newSymbol)
    return
  }

  const lastSymbolDepth = symbolDepths.get(lastSymbol)
  if (lastSymbolDepth == null) {
    return
  }

  if (newSymbolDepth <= lastSymbolDepth) {
    documentSymbols.push(newSymbol)
    return
  }

  lastSymbol.children ||= []

  appendDocumentSymbol(lastSymbol.children, symbolDepths, newSymbol)
}

/**
 * Provide LSP folding ranges for a text document.
 *
 * @param {TextDocument} document
 *   The text document to provide folding ranges for.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @returns {DocumentSymbol[]}
 *   LSP folding ranges for the entire document.
 */
export function provideDocumentSymbol(document, events) {
  /** @type {DocumentSymbol[]} */
  const documentSymbols = []

  /** @type {Map<DocumentSymbol, number>} */
  const symbolDepths = new Map()

  /** @type {Section | undefined} */
  let currentSection

  for (const [event, token] of events) {
    if (token.type === 'atxHeading' || token.type === 'setextHeading') {
      if (event === 'enter') {
        patchEndPosition(
          documentSymbols,
          document.positionAt(token.start.offset - 1)
        )

        currentSection = {heading: token}
        continue
      }

      const section = nonNull(currentSection)
      const selectionRange = toRange(nonNull(section.headingText))

      /** @type {DocumentSymbol} */
      const documentSymbol = {
        name: document.getText(selectionRange),
        kind: /** @satisfies {typeof SymbolKind.String} */ (15),
        range: toRange(section.heading),
        selectionRange
      }
      symbolDepths.set(documentSymbol, nonNull(section.depth))
      appendDocumentSymbol(documentSymbols, symbolDepths, documentSymbol)

      currentSection = undefined
      continue
    }

    if (event === 'exit') {
      continue
    }

    if (token.type === 'atxHeadingText' || token.type === 'setextHeadingText') {
      nonNull(currentSection).headingText = token
      continue
    }

    if (token.type === 'atxHeadingSequence') {
      nonNull(currentSection).depth = token.end.offset - token.start.offset
      continue
    }

    if (token.type === 'setextHeadingLineSequence') {
      const text = document.getText(toRange(token))
      nonNull(currentSection).depth = text.startsWith('===') ? 1 : 2
      continue
    }
  }

  patchEndPosition(documentSymbols, document.positionAt(Infinity))

  return documentSymbols
}
