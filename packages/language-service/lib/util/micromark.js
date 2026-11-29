/**
 * @import {Event, Extension, Token} from 'micromark-util-types'
 */

import {parse, postprocess, preprocess} from 'micromark'

/**
 * @param {string} content
 * @param {Extension[][]} attempts
 * @returns {Event[]}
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
 * @param {Token} token
 * @returns {boolean}
 */
export function isLineEnding(token) {
  return token.type === 'lineEnding' || token.type === 'lineEndingBlank'
}
