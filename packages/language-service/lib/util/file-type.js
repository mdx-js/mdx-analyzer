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
