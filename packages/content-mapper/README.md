# `@mdx-js/content-mapper`

[![Build][build-badge]][build]
[![Coverage][coverage-badge]][coverage]
[![Sponsors][sponsors-badge]][collective]
[![Backers][backers-badge]][collective]
[![Chat][chat-badge]][chat]

A [TypeScript][] content mapper for [MDX][] content.

## Contents

* [Install](#install)
* [Use](#use)
* [Configuration](#configuration)
  * [Extensions](#extensions)
  * [Options](#options)
* [Security](#security)
* [Compatibility](#compatibility)
* [Contribute](#contribute)
* [Sponsor](#sponsor)
* [Changelog](#changelog)
* [License](#license)

## Install

In Node.js (version 22+), install with [npm][]:

```sh
npm install @mdx-js/content-mapper
```

## Use

After [Configuring][configuration] the content mapper,
you can type check your project, including MDX files,
using the following command:

```sh
tsc --runExternalCode
```

## Configuration

In your [`tsconfig.json`][tsconfig] file, add this package to your
`contentMappers` array.
Create the `contentMappers` array if you don’t have it yet.

```jsonc
{
  "compilerOptions": {
    "checkJs": true,
    "jsx": "react-jsx",
    "module": "preserve",
    "noEmit": true,
    "target": "esnext"
    // etc…
  },
  "contentMappers": [
    {
      "package": "@mdx-js/content-mapper",
      "options": {
        // Content mapper options go here.
      }
    }
  ]
}
```

### Extensions

The `extensions` field tells TypeScript which file extensions the content
mapper should handle.
The default is `[".mdx"]`.
If you use the MDX compiler to compile regular Markdown files,
list the file extensions you want to check.
For example: `[".mdx", ".md"]`.
The list you specify replaces the default.

### Options

#### `checkCodeBlocks`

If enabled, code blocks with the following languages are type checked:

* `cjs`
* `cts`
* `javascript`
* `javascriptreact`
* `js`
* `json`
* `jsonc`
* `jsx`
* `mjs`
* `mts`
* `ts`
* `tsx`
* `typescript`
* `typescriptreact`

Note that you must enable `allowJs` or `checkJs` to allow type checking of
JavaScript code blocks.

#### `checkMdx`

If you didn’t specify `checkJs` in your compiler options,
you can use this option to enable type checking for MDX content.
Note that you need to specify `allowJs` in the compiler options for this to
work.

#### `mdExtensions`

The MDX compiler compiles `.mdx` files to components,
but it can also compile regular markdown files.
By default it uses the [`markdown-extensions`][markdown-extensions] to
determine which file to treat as markdown.
You can use the `mdExtensions` field to override this.

Don’t forget to add any additional extensions you want to check to the
[`extensions`][extensions] field as well.

#### `preset`

A preset helps infer MDX props for some popular frameworks.
The following presets re supported:

* `next`: Infer the props for the [Next.js][] [App Router][].
  This depends on the [route props helpers][].
* `@react-router/fs-routes`: Infer the props for [React Router][]’s
  [file route conventions][].
  This depends on the [route module type safety][].

#### `providerImportSource`

This option allows you to define an MDX provider import source from which
`useMDXComponents` is imported.
This is then used to type check the components you provide to your MDX files
This is resolved relative to your `tsconfig.json` file.

Next.js supports the [`mdx-components`][mdx-components] file.
If you have this file, set this option to `./mdx-components` or `./src/mdx-components`
respectively.

If you are using [`@mdx-js/react`][mdx-react], [`@mdx-js/preact`][mdx-preact],
or [`@mdx-js/vue`][mdx-vue], you should ask yourself if you even need this
package.
If you only use the provider in one place, you don’t.
Instead, you can create a file named `mdx-components.tsx` that exports a
function named `useMDXComponents`:

```tsx
import { Banner } from './components/banner.js'
import { Button } from './components/button.js'
import { Chart } from './components/chart.js'

const components = {
  Banner,
  Button,
  Chart
} as const

export function useMDXComponents(): typeof components {
  return components
}
```

Now configure a [subpath import][] in your `package.json` that points
`#mdx-components` to this file.
This will make your bundler and TypeScript understand `#mdx-components` imports.

```jsonc
{
  "name": "your-app",
  "version": "1.0.0",
  "type": "module",
  "imports": {
    "#mdx-components": "./mdx-components.tsx"
    // Optional additional subpath umports…
  }
  // Rest of package.json…
}
```

Now set the MDX option `providerImportSource` to `#mdx-components` in your
bundler configuration, such as [`vite.config.js`][vite config] or
[`webpack.config.js`][webpack config].
Also set this option in the content mapper.

If you **must** use multiple providers or provide components dynamically in
some other way, you can have a look at TypeScript [project references][].

#### `recmaPlugins`

An array of recma plugin names or plugin tuples to use.
Currently the only supported plugin is
[`recma-export-filepath`][recma-export-filepath].

#### `rehypePlugins`

An array of rehype plugin names or plugin tuples to use.
Supported plugins are:

* [`@stefanprobst/rehype-extract-toc`][rehype-extract-toc].
* [`rehype-mdx-title`][rehype-mdx-title].

#### `remarkPlugins`

An array of remark plugin names or plugin tuples to use.
Currently the only supported transformer plugin is
[`remark-mdx-frontmatter`][remark-mdx-frontmatter].

Additionally, remark plugins are supported that extend MDX at the parser level.
If you use such plugins, you must make sure they are installed in your `node_modules`.
Some popular plugins are:

* [`remark-directive`][remark-directive]
* [`remark-frontmatter`][remark-frontmatter]
* [`remark-gfm`][remark-gfm]
* [`remark-math`][remark-math]

## Security

By default, `tsc` is a self-contained binary that doesn’t execute third party
code.
By using content mappers, you are deliberately breaking this trust boundary.
If you specify any [remark plugins](#remarkplugins), these will be imported.
Make sure you trust the remark plugins you use.

## Compatibility

This project is compatible with TypeScript 7.1 or greater and Node.js 22 or
greater.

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

[app router]: https://nextjs.org/docs/app

[author]: https://github.com/remcohaszing

[backers-badge]: https://opencollective.com/unified/backers/badge.svg

[build]: https://github.com/mdx-js/mdx-analyzer/actions

[build-badge]: https://github.com/mdx-js/mdx-analyzer/workflows/main/badge.svg

[chat]: https://github.com/mdx-js/mdx/discussions

[chat-badge]: https://img.shields.io/badge/chat-discussions-success.svg

[code of conduct]: https://github.com/mdx-js/.github/blob/main/code-of-conduct.md

[collective]: https://opencollective.com/unified

[configuration]: #configuration

[contribute]: https://mdxjs.com/community/contribute/

[coverage]: https://codecov.io/github/mdx-js/mdx-analyzer

[coverage-badge]: https://img.shields.io/codecov/c/github/mdx-js/mdx-analyzer/main.svg

[extensions]: #extensions

[file route conventions]: https://reactrouter.com/how-to/file-route-conventions

[markdown-extensions]: https://github.com/sindresorhus/markdown-extensions

[mdx]: https://mdxjs.com

[mdx-components]: https://nextjs.org/docs/app/api-reference/file-conventions/mdx-components

[mdx-preact]: https://mdxjs.com/packages/preact/

[mdx-react]: https://mdxjs.com/packages/react/

[mdx-vue]: https://mdxjs.com/packages/vue/

[mit]: LICENSE

[next.js]: https://nextjs.org

[npm]: https://docs.npmjs.com/cli/install

[project references]: https://www.typescriptlang.org/docs/handbook/project-references.html

[react router]: https://reactrouter.com

[recma-export-filepath]: https://github.com/remcohaszing/recma-export-filepath

[rehype-extract-toc]: https://github.com/stefanprobst/rehype-extract-toc

[rehype-mdx-title]: https://github.com/remcohaszing/rehype-mdx-title

[remark-directive]: https://github.com/remarkjs/remark-directive

[remark-frontmatter]: https://github.com/remarkjs/remark-frontmatter

[remark-gfm]: https://github.com/remarkjs/remark-gfm

[remark-math]: https://github.com/remarkjs/remark-math

[remark-mdx-frontmatter]: https://github.com/remcohaszing/remark-mdx-frontmatter

[route module type safety]: https://reactrouter.com/how-to/route-module-type-safety

[route props helpers]: https://nextjs.org/docs/app/getting-started/layouts-and-pages#route-props-helpers

[sponsor]: https://mdxjs.com/community/sponsor/

[sponsors-badge]: https://opencollective.com/unified/sponsors/badge.svg

[subpath import]: https://nodejs.org/api/packages.html#subpath-imports

[support]: https://mdxjs.com/community/support/

[tsconfig]: https://www.typescriptlang.org/tsconfig/

[typescript]: https://www.typescriptlang.org

[vite config]: https://vite.dev/config/

[webpack config]: https://webpack.js.org/configuration/
