/**
 * @import {Options} from 'acorn'
 */

import {Parser} from 'acorn'
import jsx from 'acorn-jsx'

export const acorn = Parser.extend(jsx())

/** @type {Options} */
export const acornOptions = {
  ecmaVersion: 2026
}
