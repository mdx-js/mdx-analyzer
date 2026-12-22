# @mdx-js/content-mapper

## 0.2.0

### Minor Changes

- [`b6bc88d`](https://github.com/mdx-js/mdx-analyzer/commit/b6bc88d6f60af925285aff96777e376f555c3c85) - Remove special treatment of the default TypeScript project.

### Patch Changes

- [`6551950`](https://github.com/mdx-js/mdx-analyzer/commit/65519509d1eadd22a4225a8608812820f7b5164c) - Properly treat markdown link content as children of that link.

## 0.1.1

### Patch Changes

- [#557](https://github.com/mdx-js/mdx-analyzer/pull/557) [`62f36a1`](https://github.com/mdx-js/mdx-analyzer/commit/62f36a12dc18ec2415f34195915b529342a56140) - Support the latest JavaScript syntax, such as import attributes.

- [`ed097ac`](https://github.com/mdx-js/mdx-analyzer/commit/ed097ac62ac44c70b8ce4c4dbce4a3628e6cf7ed) - Add support for `@stefanprobst/rehype-extract-toc`

- [`2d3c326`](https://github.com/mdx-js/mdx-analyzer/commit/2d3c3261d98365bc298262baad66803e2934d454) - Fix mapping of strong tags inside JSX.

## 0.1.0

### Minor Changes

- [#547](https://github.com/mdx-js/mdx-analyzer/pull/547) [`cb99639`](https://github.com/mdx-js/mdx-analyzer/commit/cb9963916121522c7d01f41e0cc0d919bf27a2d6) - Rename `mdx-content-mapper` to `@mdx-js/content-mapper`.

### Patch Changes

- [#551](https://github.com/mdx-js/mdx-analyzer/pull/551) [`aae4a46`](https://github.com/mdx-js/mdx-analyzer/commit/aae4a46dd65714220d9e8a3e106e176e3a07112e) - Declare `.mdx` as the default extension in the content mapper manifest.
  The `extensions` field in `tsconfig.json` is now optional with TypeScript 7.1 RC and later.
