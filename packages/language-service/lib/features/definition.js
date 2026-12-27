/**
 * @import {Event, Token} from 'micromark-util-types'
 * @import {DefinitionLink, Position, Range} from 'vscode-languageserver-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 * @import {LanguageServiceContext} from '../util/types.js';
 */

import {
  createDocumentDefinitions,
  createDocumentHeadings
} from '../util/context.js'
import {contains, toRange} from '../util/position.js'

/**
 * Provide LSP definitions for a text document.
 *
 * @param {LanguageServiceContext} context
 *   Language service context.
 * @param {TextDocument} document
 *   The text document to provide definitions for.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @param {Position} position
 *   The LSP position of the cursor.
 * @returns {Promise<DefinitionLink[]>}
 *   LSP definitions at the cursor.
 */
export async function provideDefinition(context, document, events, position) {
  const headings = createDocumentHeadings(document)
  const definitions = createDocumentDefinitions(document)

  let isReference = false

  /** @type {Range | undefined} */
  let originSelectionRange

  /** @type {Token | undefined} */
  let labelText

  for (const [event, token] of events) {
    headings.collect(event, token)
    definitions.collect(event, token)

    if (event === 'exit') {
      if (token.type === 'link' || token.type === 'image') {
        if (!originSelectionRange && labelText) {
          originSelectionRange = toRange(labelText)
        }
        labelText = undefined
      }

      continue
    }

    if (token.type === 'labelText') {
      if (contains(token, position)) {
        labelText = token
        isReference = true
      }
      continue
    }

    if (token.type === 'referenceString') {
      if (contains(token, position)) {
        originSelectionRange = toRange(token)
        isReference = true
      }
      continue
    }

    if (token.type === 'resourceDestinationString') {
      if (contains(token, position)) {
        originSelectionRange = toRange(token)
      }
      continue
    }
  }

  if (!originSelectionRange) {
    return []
  }

  const originSelectionText = document.getText(originSelectionRange)

  if (isReference) {
    const definitionTokens = definitions.result.get(
      originSelectionText.toLowerCase()
    )

    if (!definitionTokens) {
      return []
    }

    return [
      {
        originSelectionRange,
        targetUri: document.uri,
        targetRange: toRange(definitionTokens.definition),
        targetSelectionRange: toRange(definitionTokens.definitionLabel)
      }
    ]
  }

  const text = originSelectionText
  const hashIndex = text.indexOf('#')

  if (hashIndex === -1) {
    return []
  }

  if (hashIndex === 0) {
    const headingTokens = headings.result.get(text.slice(1))

    if (!headingTokens) {
      return []
    }

    return [
      {
        originSelectionRange,
        targetUri: document.uri,
        targetRange: toRange(headingTokens.heading),
        targetSelectionRange: toRange(headingTokens.headingText)
      }
    ]
  }

  if (URL.canParse(text)) {
    return []
  }

  const targetUrl = new URL(text, document.uri)
  targetUrl.hash = ''
  targetUrl.search = ''
  const externalDocument = await context.readFile(String(targetUrl))

  if (!externalDocument) {
    return []
  }

  const externalEvents = context.parseDocument(externalDocument)
  if (!externalEvents) {
    return []
  }

  const externalHeadings = createDocumentHeadings(externalDocument)
  externalHeadings.collectAll(externalEvents)

  const hash = text.slice(hashIndex + 1)
  const externalHeadingTokens = externalHeadings.result.get(hash)

  if (!externalHeadingTokens) {
    return []
  }

  return [
    {
      originSelectionRange,
      targetUri: externalDocument.uri,
      targetRange: toRange(externalHeadingTokens.heading),
      targetSelectionRange: toRange(externalHeadingTokens.headingText)
    }
  ]
}
