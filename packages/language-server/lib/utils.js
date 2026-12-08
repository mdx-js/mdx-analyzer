/**
 * Check if a value is an object.
 *
 * @param {unknown} value
 *   The value to check.
 * @returns {value is Record<PropertyKey, unknown>}
 *   Whether or not the value is an object.
 */
function isRecord(value) {
  return value != null && typeof value === 'object'
}

/**
 * Ensure the value is returned as an object.
 *
 * @param {unknown} value
 *   The value to check.
 * @returns {Record<PropertyKey, unknown>}
 *   The value if it’s an object, otherwise an empty object.
 */
export function asRecord(value) {
  if (isRecord(value)) {
    return value
  }

  return {}
}
