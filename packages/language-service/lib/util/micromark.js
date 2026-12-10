/**
 * @import {Event, Extension, Token} from 'micromark-util-types'
 */

import {parse, postprocess, preprocess} from 'micromark'

/**
 * Attempt to fully parse a micromark document.
 *
 * @param {string} content
 *   The content to parse.
 * @param {Extension[][]} attempts
 *   An array of micromark extension arrays to attempt to parse with.
 * @returns {Event[]}
 *   An array of micromark events that represents the document.
 */
export function parseDocument(content, attempts) {
  for (const extensions of attempts) {
    try {
      return postprocess(
        parse({extensions})
          .document()
          .write(preprocess()(content, undefined, true))
      )
    } catch {
      continue
    }
  }

  return []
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
