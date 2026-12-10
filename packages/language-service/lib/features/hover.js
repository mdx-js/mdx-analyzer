/**
 * @import {Event, Token} from 'micromark-util-types'
 * @import {Hover, Position} from 'vscode-languageserver-types'
 * @import {TextDocument} from 'vscode-languageserver-textdocument';
 */

import {imageExtensions} from '../util/constants.js'
import {hasExtension} from '../util/file-type.js'
import {toMarkup} from '../util/mdast.js'
import {isAfter, isBefore, toRange} from '../util/position.js'

/**
 * Provide LSP hover information for a text document.
 *
 * @param {TextDocument} document
 *   The text document to hover information for.
 * @param {Event[]} events
 *   The text document parsed into micromark events.
 * @param {Position} position
 *   The LSP position of the cursor.
 * @returns {Hover | undefined}
 *   The hover information at the cursor.
 */
export function provideHover(document, events, position) {
  let isResource = false

  /** @type {Token | undefined} */
  let resourceTitleString

  /** @type {Token | undefined} */
  let resourceDestinationString

  /** @type {Token | undefined} */
  let labelText

  for (const [event, token] of events) {
    if (event === 'enter' && isResource) {
      if (token.type === 'resourceDestinationString') {
        resourceDestinationString = token
      } else if (token.type === 'resourceTitleString') {
        resourceTitleString = token
      } else if (token.type === 'labelText') {
        labelText = token
      }
      continue
    }

    if (isBefore(token, position)) {
      continue
    }

    if (isAfter(token, position)) {
      continue
    }

    if (token.type === 'image' || token.type === 'link') {
      if (event === 'enter') {
        isResource = true
        continue
      }

      if (!resourceDestinationString) {
        break
      }

      try {
        const range = toRange(resourceDestinationString)
        const url = new URL(document.getText(range), document.uri)

        if (hasExtension(url.pathname, imageExtensions)) {
          const title = resourceTitleString
            ? document.getText(toRange(resourceTitleString))
            : undefined
          const alt = labelText
            ? document.getText(toRange(labelText))
            : undefined

          return {
            contents: toMarkup({
              type: 'link',
              url: String(url),
              title,
              children: [{type: 'image', alt, url: String(url), title}]
            }),
            range
          }
        }
      } catch {
        return
      }
    }
  }
}
