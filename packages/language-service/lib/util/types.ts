/**
 * Either a type, or a type wrapped in a promise.
 *
 * @template T
 *   The wrapped type.
 */
export type Promisable<T> = PromiseLike<T> | T
