/**
 * @import {TextDocument} from 'vscode-languageserver-textdocument'
 */

/**
 * Check if the file name has any of the given extensions.
 *
 * @param {string} fileName
 *   The file name to check.
 * @param {string[]} extensions
 *   The file extensions to check for.
 * @returns {boolean}
 *   Whether or not the file name has any of the given extensions.
 */
export function hasExtension(fileName, extensions) {
  return extensions.some((extension) => fileName.endsWith(extension))
}

/**
 * Check if a document is an MDX document. This is based on the language ID.
 *
 * @param {TextDocument} document
 *   The document to check.
 * @returns {boolean}
 *   Whether or not the document is an MDX document.
 */
export function isMdxDocument(document) {
  return document.languageId === 'mdx'
}

/**
 * Check if a document is a markdown document. This is based on the language ID.
 *
 * @param {TextDocument} document
 *   The document to check.
 * @returns {boolean}
 *   Whether or not the document is a markdown document.
 */
export function isMarkdownDocument({languageId}) {
  return (
    // Markdown language IDs supported by VSCode.
    // https://github.com/microsoft/vscode/blob/1.151.1/extensions/markdown-basics/package.json#L17
    languageId === 'markdown' ||
    // https://github.com/microsoft/vscode/blob/1.151.1/extensions/prompt-basics/package.json#L15-L69
    languageId === 'chatagent' ||
    languageId === 'instructions' ||
    languageId === 'prompt' ||
    languageId === 'skill' ||
    // https://github.com/microsoft/vscode/blob/1.151.1/extensions/julia/package.json#L30
    languageId === 'juliamarkdown'
  )
}
