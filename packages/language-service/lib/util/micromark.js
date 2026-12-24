/**
 * @import {Event, Extension, Token} from 'micromark-util-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 */

import {parse, postprocess, preprocess} from 'micromark'
import {mdxExpression} from 'micromark-extension-mdx-expression'
import {mdxJsx} from 'micromark-extension-mdx-jsx'
import {mdxMd} from 'micromark-extension-mdx-md'
import {mdxjsEsm} from 'micromark-extension-mdxjs-esm'

import {acorn, acornOptions} from './acorn.js'
import {isMarkdownDocument, isMdxDocument} from './file-type.js'

/**
 * Attempt to fully parse a micromark document.
 *
 * @param {TextDocument} document
 *   The text document to parse.
 * @param {Extension[]} extensions
 *   An array of micromark extension arrays to attempt to parse with.
 * @returns {Event[] | undefined}
 *   An array of micromark events that represents the document.
 */
function attempt(document, extensions) {
  return postprocess(
    parse({extensions})
      .document()
      .write(preprocess()(document.getText(), undefined, true))
  )
}

/**
 * Attempt to fully parse a micromark document.
 *
 * @param {TextDocument} document
 *   The text document to parse.
 * @param {Extension[]} extensions
 *   An array of micromark extension arrays to attempt to parse with.
 * @returns {Event[] | undefined}
 *   An array of micromark events that represents the document.
 */
export function parseDocument(document, extensions) {
  if (isMarkdownDocument(document)) {
    return attempt(document, extensions)
  }

  if (!isMdxDocument(document)) {
    return
  }

  try {
    return attempt(document, [
      mdxExpression({acorn, acornOptions}),
      mdxJsx({acorn, acornOptions}),
      mdxMd(),
      mdxjsEsm({acorn, acornOptions}),
      ...extensions
    ])
  } catch {
    return attempt(document, [mdxMd(), ...extensions])
  }
}

/**
 * Check whether a micromark token is a line ending.
 *
 * @param {Token} token
 *   The micromark token to check.
 * @returns {boolean}
 *   Whether or not the given token is a line ending.
 */
export function isLineEnding(token) {
  return token.type === 'lineEnding' || token.type === 'lineEndingBlank'
}
