/**
 * @import {Options} from 'acorn'
 */

import {Parser} from 'acorn'
import jsx from 'acorn-jsx'

export const acorn = Parser.extend(jsx())

/**
 * TypeScript parses the generated code, so accept any syntax acorn supports.
 *
 * @type {Options}
 */
export const acornOptions = {ecmaVersion: 'latest'}
