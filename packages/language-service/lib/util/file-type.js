/**
 * Check if the file name has any of the given extensions.
 *
 * @param {string} fileName
 * @param {string[]} extensions
 * @returns {boolean}
 */
export function hasExtension(fileName, extensions) {
  return extensions.some((extension) => fileName.endsWith(extension))
}
