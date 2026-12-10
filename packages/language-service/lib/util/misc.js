/**
 * Assert that a value is not null.
 *
 * @template T
 *   The type of the value.
 * @param {T} value
 *   The value to check.
 * @returns {NonNullable<T>}
 *   The input value.
 */
export function nonNull(value) {
  if (value == null) {
    throw new Error('Unexpected null value')
  }

  return value
}

/**
 * Find the an item an an array searching backwards, starting at a given index.
 *
 * @template T
 *   The type of the array items.
 * @param {T[]} array
 *   The array to search.
 * @param {(item: T) => boolean} predicate
 *   The predicate used to check if an item is a match.
 * @param {number} start
 *   The starting index.
 * @returns {T | undefined}
 *   The item, if a match was found. Otherwise undefined.
 */
export function findLast(array, predicate, start) {
  for (let index = start; index >= 0; index -= 1) {
    const item = array[index]
    if (predicate(item)) {
      return item
    }
  }
}
