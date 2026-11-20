import {start} from 'node:repl'

/**
 * @template T
 * @param {T} value
 * @returns {NonNullable<T>}
 */
export function nonNull(value) {
  if (value == null) {
    throw new Error('Unexpected null value')
  }

  return value
}

/**
 * @template T
 * @param {T[]} array
 * @param {(item: T) => boolean} predicate
 * @param {number} start
 * @returns {T | undefined}
 */
export function findLast(array, predicate, start) {
  for (let index = start; index >= 0; index -= 1) {
    const item = array[index]
    if (predicate(item)) {
      return item
    }
  }
}
