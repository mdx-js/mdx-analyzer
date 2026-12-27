# `@mdx-js/language-service`

[![Build][build-badge]][build]
[![Coverage][coverage-badge]][coverage]
[![Downloads][downloads-badge]][downloads]
[![Size][size-badge]][size]
[![Sponsors][sponsors-badge]][collective]
[![Backers][backers-badge]][collective]
[![Chat][chat-badge]][chat]

An [LSP][]-based language service for [MDX][].

## Contents

* [What is this?](#what-is-this)
* [When should I use this?](#when-should-i-use-this)
* [Install](#install)
* [Use](#use)
* [API](#api)
  * [`createLanguageService(options: MdxLanguageServiceOptions)`](#createlanguageserviceoptions-mdxlanguageserviceoptions)
  * [`MdxLanguageService`](#mdxlanguageservice)
  * [`MdxLanguageServiceCommands`](#mdxlanguageservicecommands)
* [Compatibility](#compatibility)
* [Types](#types)
* [Security](#security)
* [Contribute](#contribute)
* [Sponsor](#sponsor)
* [Changelog](#changelog)
* [License](#license)

## What is this?

This package exports a programmatic [LSP][] interface which can be used to build
[MDX][] editor features.

## When should I use this?

This package is intended for use by
[`@mdx-js/language-server`][mdx-language-server].
It can also be used to integrate MDX editor features into other projects.

## Install

This package is [ESM only][esm].
In Node.js (version 22+), install with [npm][]:

```sh
npm install @mdx-js/language-service
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import {
    createLanguageService
  } from 'https://esm.sh/@mdx-js/language-service?bundle'
</script>
```

## Use

* First, create a language service.
  This language service creates an internal cache, so each document is only
  parsed once.
* Optionally, configure [micromark extensions][]
* Lastly, provide editor integration by handling editor requests.

```js
import {readdir, readFile} from 'node:fs/promises'
import {extname} from 'node:path'

import {createLanguageService} from '@mdx-js/language-service'
import {gfm} from 'micromark-extension-gfm'
import {TextDocument} from 'vscode-languageserver-textdocument'
import {Position} from 'vscode-languageserver-types'

// Create a stateful language service.
const ls = createLanguageService({
  async readDirectory(uri) {
    try {
      const files = await readdir(new URL(uri), {
        withFileTypes: true
      })
      return files.map((dirent) => ({
        name: dirent.name,
        isDirectory: dirent.isDirectory()
      }))
    } catch {
      return []
    }
  },
  async readFile(uri) {
    try {
      const content = await readFile(new URL(uri), 'utf8')
      const ext = extname(uri)
      const languageId = ext === 'mdx' ? 'mdx' : ext === 'md' ? 'markdown' : 'plaintext'
      const version = 1
      return TextDocument.create(uri, languageId, version, content)
    } catch {
      // Do nothing
    }
  }
})

// Optionally, configure micromark extensions.
ls.setExtensions([gfm()])

// Get a document somehow. Typically these are synchronized by an editor integration.
const document = TextDocument.create(
  'file:///home/user/Projects/example.mdx',
  'mdx',
  1,
  '![MDX icon](https://mdxjs.com/icon.svg)'
)

// Get hover information at a given position.
const position = Position.create(0, 30)
const hover = ls.provideHover(document, position)

// Do something with this hover information.
console.log(hover)
```

## API

This package exports the identifier `createLanguageService`.
There is no default export.

### `createLanguageService(options: MdxLanguageServiceOptions)`

Create an MDX language service.

The language service provides an LSP-compatible API.
Internally it caches micromark events between requests.

#### Options

* `readDirectory(uri: string): FileEntry[]`
  — Read the directory of the given URI.

#### Returns

([`MdxLanguageService`][mdxlanguageservice])

### `MdxLanguageService`

An LSP-based language service for MDX documents.

#### Fields

* `commands` ([`MdxLanguageServiceCommands`][mdxlanguageservicecommands])
  — LSP-based [commands][lsp commands] to execute on a markdown document.
* `provideCompletion(document: TextDocument, position: Position): Promise<CompletionItem[]> | undefined`
  — Provide LSP [completions][lsp completion] for a text document at the given
  position.
* `provideDefinition(document: TextDocument, position: Position): DefinitionLink[] | undefined`
  — Provide LSP [definitions][lsp definition] for a text document at the given
  position.
* `provideDocumentLinks(document: TextDocument): DocumentLink[] | undefined`
  — Provide LSP [document links][lsp document link] for a text document.
* `provideDocumentSymbol(document: TextDocument): DocumentSymbol[] | undefined`
  — Provide LSP [document symbols][lsp document symbol] for a text document.
* `provideFoldingRanges(document: TextDocument): FoldingRange[] | undefined`
  — Provide LSP [folding ranges][lsp folding range] for a text document at the
  given position.
* `provideHover(document: TextDocument, position: Position): Hover | undefined`
  — Provide LSP [hover information][lsp hover] for a text document at the given
  position.
* `provideReferences(document: TextDocument, position: Position): Location[] | undefined`
  — Provide LSP [references][lsp references] for a text document at the given
  position.
* `setExtensions(extensions: Extension[]): undefined`
  — Update the micromark extension of the language service.

### `MdxLanguageServiceCommands`

LSP-based [commands][lsp commands] to execute on a markdown document.

#### Fields

* `toggleDelete(document: TextDocument, range: Range): WorkspaceEdit | undefined`
  — Toggle GFM ~~delete~~ syntax.
* `toggleEmphasis(document: TextDocument, range: Range): WorkspaceEdit | undefined`
  — Toggle markdown *emphasis* syntax.
* `toggleInlineCode(document: TextDocument, range: Range): WorkspaceEdit | undefined`
  — Toggle markdown `inline code` syntax.
* `toggleStrong(document: TextDocument, range: Range): WorkspaceEdit | undefined`
  — Toggle markdown **strong** syntax.

## Compatibility

This project is compatible Node.js 22+.

## Types

This package is fully typed with [TypeScript][].

## Security

This package provides editor support for [MDX][] files.
Some editor features modify your source code, for example suggestions and
automatic refactors.
It is recommended to keep your source code under version control.

## Contribute

See [§ Contribute][contribute] on our website for ways to get started.
See [§ Support][support] for ways to get help.

This project has a [code of conduct][].
By interacting with this repository, organization, or community you agree to
abide by its terms.

## Sponsor

See [§ Sponsor][sponsor] on our site for how to help financially.

<table>
<tr valign="middle">
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://vercel.com">Vercel</a><br><br>
  <a href="https://vercel.com"><img src="https://avatars1.githubusercontent.com/u/14985020?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.gatsbyjs.com">Gatsby</a><br><br>
  <a href="https://www.gatsbyjs.com"><img src="https://avatars1.githubusercontent.com/u/12551863?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://motif.land">Motif</a><br><br>
  <a href="https://motif.land"><img src="https://avatars1.githubusercontent.com/u/74457950?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.hashicorp.com">HashiCorp</a><br><br>
  <a href="https://www.hashicorp.com"><img src="https://avatars1.githubusercontent.com/u/761456?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.gitbook.com">GitBook</a><br><br>
  <a href="https://www.gitbook.com"><img src="https://avatars1.githubusercontent.com/u/7111340?s=256&v=4" width="128"></a>
</td>
</tr>
<tr valign="middle"></tr>
<tr valign="middle">
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://americanexpress.io">American Express</a><br><br>
  <a href="https://americanexpress.io"><img src="https://avatars1.githubusercontent.com/u/3853301?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.netlify.com">Netlify</a><br><br>
  <!--OC has a sharper image-->
  <a href="https://www.netlify.com"><img src="https://images.opencollective.com/netlify/4087de2/logo/256.png" width="128"></a>
</td>
<td width="10%" align="center">
  <a href="https://themeisle.com">ThemeIsle</a><br><br>
  <a href="https://themeisle.com"><img src="https://avatars1.githubusercontent.com/u/58979018?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://mochajs.org">Mocha</a><br><br>
  <a href="https://mochajs.org"><img src="https://avatars1.githubusercontent.com/u/8770005?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://www.val.town">Val Town</a><br><br>
  <a href="https://www.val.town"><img src="https://avatars1.githubusercontent.com/u/114268765?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://expo.dev">Expo</a><br><br>
  <a href="https://expo.dev"><img src="https://avatars1.githubusercontent.com/u/12504344?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://markdown.space">Markdown Space</a><br><br>
  <a href="https://markdown.space"><img src="https://images.opencollective.com/markdown-space/e1038ed/logo/128.png" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://mintlify.com">Mintlify</a><br><br>
  <a href="https://mintlify.com"><img src="https://avatars1.githubusercontent.com/u/93011474?s=128&v=4" width="64"></a>
</td>
</tr>
<tr valign="middle">
<td width="10%" align="center">
  <a href="https://gusto.com">Gusto</a><br><br>
  <a href="https://gusto.com"><img src="https://avatars1.githubusercontent.com/u/3697270?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  Boost Note<br><br>
  <img src="https://images.opencollective.com/boosthub/6318083/logo/128.png" width="64">
</td>
<td width="10%" align="center">
  <a href="https://torutek.com">Torutek</a><br><br>
  <a href="https://torutek.com"><img src="https://images.opencollective.com/torutek/logo/128.png" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://stackblitz.com">StackBlitz</a><br><br>
  <a href="https://stackblitz.com"><img src="https://avatars1.githubusercontent.com/u/28635252?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://www.holloway.com">Holloway</a><br><br>
  <a href="https://www.holloway.com"><img src="https://avatars1.githubusercontent.com/u/35904294?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://www.coinbase.com">Coinbase</a><br><br>
  <a href="https://www.coinbase.com"><img src="https://avatars1.githubusercontent.com/u/1885080?s=128&v=4" width="64"></a>
</td>
</tr>
<tr valign="middle">
<td width="100%" align="center" colspan="10">
  <br>
  <a href="https://opencollective.com/unified"><strong>You?</strong></a>
  <br><br>
</td>
</tr>
</table>

## Changelog

Detailed changes for each release are documented in [CHANGELOG.md](./CHANGELOG.md).

## License

[MIT][] © [Remco Haszing][author]

[author]: https://github.com/remcohaszing

[backers-badge]: https://opencollective.com/unified/backers/badge.svg

[build]: https://github.com/mdx-js/mdx-analyzer/actions

[build-badge]: https://github.com/mdx-js/mdx-analyzer/workflows/main/badge.svg

[chat]: https://github.com/mdx-js/mdx/discussions

[chat-badge]: https://img.shields.io/badge/chat-discussions-success.svg

[code of conduct]: https://github.com/mdx-js/.github/blob/main/code-of-conduct.md

[collective]: https://opencollective.com/unified

[contribute]: https://mdxjs.com/community/contribute/

[coverage]: https://codecov.io/github/mdx-js/mdx-analyzer

[coverage-badge]: https://img.shields.io/codecov/c/github/mdx-js/mdx-analyzer/main.svg

[downloads]: https://www.npmjs.com/package/@mdx-js/language-service

[downloads-badge]: https://img.shields.io/npm/dm/@mdx-js/language-service.svg

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[lsp]: https://microsoft.github.io/language-server-protocol

[lsp commands]: https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#command

[lsp completion]: https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/

[lsp definition]: https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_definition

[lsp document link]: https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_documentLink

[lsp document symbol]: https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_documentSymbol

[lsp folding range]: https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_foldingRange

[lsp hover]: https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_hover

[lsp references]: https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_references

[mdx]: https://mdxjs.com

[mdx-language-server]: https://github.com/mdx-js/mdx-analyzer/tree/main/packages/language-server

[mdxlanguageservice]: #mdxlanguageservice

[mdxlanguageservicecommands]: #mdxlanguageservicecommands

[micromark extensions]: https://github.com/micromark/micromark#extensions

[mit]: LICENSE

[npm]: https://docs.npmjs.com/cli/install

[size]: https://bundlejs.com/?q=@mdx-js/language-service

[size-badge]: https://img.shields.io/bundlejs/size/@mdx-js/language-service

[sponsor]: https://mdxjs.com/community/sponsor/

[sponsors-badge]: https://opencollective.com/unified/sponsors/badge.svg

[support]: https://mdxjs.com/community/support/

[typescript]: https://typescriptlang.org
