/**
 * @import {Event, Extension} from 'micromark-util-types'
 */

import {Parser} from 'acorn'
import jsx from 'acorn-jsx'
import {parse, postprocess, preprocess} from 'micromark'
import {mdxExpression} from 'micromark-extension-mdx-expression'
import {mdxJsx} from 'micromark-extension-mdx-jsx'
import {mdxMd} from 'micromark-extension-mdx-md'
import {mdxjsEsm} from 'micromark-extension-mdxjs-esm'
import {TextDocument} from 'vscode-languageserver-textdocument'

export const acorn = Parser.extend(jsx())

/**
 * @param {string} content
 * @param {Extension[][]} attempts
 * @returns {Event[]}
 */
function parseDocument(content, attempts) {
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
 * @typedef MicromarkTextDocument
 * @property {(extensions: Extension[]) => undefined} setExtensions
 * @property {(document: TextDocument) => Event[]} getEvents
 */

/**
 * @returns {typeof TextDocument & MicromarkTextDocument}
 */
export function createTextDocument() {
  /** @type {Extension[]} */
  let micromarkExtensions = []

  /** @type {WeakMap<TextDocument, Event[]>} */
  const eventMap = new WeakMap()

  return {
    create(uri, languageId, version, content) {
      return TextDocument.create(uri, languageId, version, content)
    },
    update(document, changes, version) {
      eventMap.delete(document)
      return TextDocument.update(document, changes, version)
    },
    applyEdits(document, edits) {
      eventMap.delete(document)
      return TextDocument.applyEdits(document, edits)
    },

    setExtensions(extensions) {
      micromarkExtensions = extensions
    },
    getEvents(document) {
      let events = eventMap.get(document)
      if (events) {
        return events
      }

      const text = document.getText()
      events = parseDocument(text, [
        [
          mdxExpression({acorn, addResult: true}),
          mdxJsx({acorn, addResult: true}),
          mdxMd(),
          mdxjsEsm({acorn, addResult: true}),
          ...micromarkExtensions
        ],
        [mdxMd(), ...micromarkExtensions]
      ])

      eventMap.set(document, events)
      return events
    }
  }
}
