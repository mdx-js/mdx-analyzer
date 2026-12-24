import type {Event} from 'micromark-util-types'
import type {TextDocument} from 'vscode-languageserver-textdocument'

import type {MdxLanguageServiceOptions} from '../index.js'

/**
 * Either a type, or a type wrapped in a promise.
 *
 * @template T
 *   The wrapped type.
 */
export type Promisable<T> = PromiseLike<T> | T

export interface LanguageServiceContext extends MdxLanguageServiceOptions {
  /**
   * Parse a document into micromark events.
   */
  parseDocument: (document: TextDocument) => Event[] | undefined
}
