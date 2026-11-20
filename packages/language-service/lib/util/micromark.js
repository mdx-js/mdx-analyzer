/**
 * @import {Token} from 'micromark-util-types'
 */

/**
 * @param {Token} token
 * @returns {boolean}
 */
export function isLineEnding(token) {
  return token.type === 'lineEnding' || token.type === 'lineEndingBlank'
}
