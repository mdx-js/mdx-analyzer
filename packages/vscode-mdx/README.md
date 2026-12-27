# MDX for Visual Studio Code

[![Build][build-badge]][build]
[![Coverage][coverage-badge]][coverage]
[![Sponsors][sponsors-badge]][collective]
[![Backers][backers-badge]][collective]
[![Chat][chat-badge]][chat]

[Visual Studio Code][vscode] extension to add language support for [MDX][].

## Contents

* [Install](#install)
* [Settings](#settings)
* [TypeScript](#typescript)
* [Syntax highlighting](#syntax-highlighting)
  * [Custom Languages in Code Blocks](#custom-languages-in-code-blocks)
* [ESLint](#eslint)
* [Auto-close tags](#auto-close-tags)
* [Prettier](#prettier)
* [mdxlint](#mdxlint)
* [Sponsor](#sponsor)
* [Changelog](#changelog)
* [License](#license)

## Install

[Get it on the VS Code Marketplace][marketplace] or the
[Open VSX registry][openvsx] or install it by using Quick Open
(<kbd>Ctrl</kbd> + <kbd>P</kbd>) and running the following:

```text
ext install unifiedjs.vscode-mdx
```

## Settings

All [MDX language server configurations][] can be configured via
[Visual Studio Code][vscode] settings.
MDX for VSCode supports the following additional settings:

* `mdx.server.enable` (`boolean`, default: `true`) —
  Enable the MDX language server.
* `mdx.trace.server.verbosity` (`"off"` | `"messages"` | `"compact"` |
  `"verbose"`, default: `"off"`) —
  Trace MDX language server requests in the output console.
* `mdx.trace.server.format` (`"text"` | `"json"`, default: `"text"`) —
  How to format traced MDX language server requests.

## TypeScript

This extension offers type safety for MDX files based on TypeScript’s
[types in JSDoc][jsdoc].
For MDX specific details, see the [MDX content mapper][] documentation.

Content mappers need [TypeScript][] 7.1 or greater.
Because of this, you need to install the
[TypeScript 7 extension][vscode typescript].

TypeScript 7.0 and below are not supported.

## Syntax highlighting

Syntax highlighting for MDX is based on the [MDX TextMate grammar][].

### Custom Languages in Code Blocks

MDX for Visual Studio Code supports syntax highlighting for a number of
well-known languages in code blocks.
However, it’s impossible to support all languages within the MDX extension.
Instead, if an extensions adds support for a language, it can add support for
MDX code blocks.

The following example adds support for syntax highlighting MDX code blocks
tagged with `mermaid`.
You can use this example and replace `mermaid` with the appropriate values to
support your own language.
Save the file to `syntaxes/mdx.mermaid.tmLanguage.json`.

```jsonc
{
  "fileTypes": [],
  // This can be something else.
  "scopeName": "source.mdx.mermaid.codeblock",
  "injectionSelector": "L:source.mdx",
  "patterns": [
    {
      "begin": "(?:^|\\G)[\\t ]*(`{3,})(?:[\\t ]*((?i:(?:.*\\.)?mermaid))(?:[\\t ]+((?:[^\\n\\r`])+))?)(?:[\\t ]*$)",
      "beginCaptures": {
        "1": {
          "name": "string.other.begin.code.fenced.mdx"
        },
        "2": {
          "name": "entity.name.function.mdx"
        }
      },
      "contentName": "meta.embedded.mermaid",
      "end": "(\\1)(?:[\\t ]*$)",
      "endCaptures": {
        "1": {
          "name": "string.other.end.code.fenced.mdx"
        }
      },
      "name": "markup.code.mermaid.mdx",
      "patterns": [
        {
          "include": "source.mermaid"
        }
      ]
    },
    {
      "begin": "(?:^|\\G)[\\t ]*(~{3,})(?:[\\t ]*((?i:(?:.*\\.)?mermaid))(?:[\\t ]+((?:[^\\n\\r])+))?)(?:[\\t ]*$)",
      "beginCaptures": {
        "1": {
          "name": "string.other.begin.code.fenced.mdx"
        },
        "2": {
          "name": "entity.name.function.mdx"
        }
      },
      "contentName": "meta.embedded.mermaid",
      "end": "(\\1)(?:[\\t ]*$)",
      "endCaptures": {
        "1": {
          "name": "string.other.end.code.fenced.mdx"
        }
      },
      "name": "markup.code.mermaid.mdx",
      "patterns": [
        {
          "include": "source.mermaid"
        }
      ]
    }
  ]
}
```

In `package.json`, add the following section.
Replace `mermaid` with your actual language and remove comments.

```jsonc
{
  "contributes": {
    "grammars": [
      {
        // This must match the scopeName in the tmLanguage file.
        "scopeName": "source.mdx.mermaid.codeblock",
        "path": "./syntaxes/mdx.mermaid.tmLanguage.json",
        "injectTo": [
          "source.mdx"
        ],
        "embeddedLanguages": {
          "source.mermaid": "mermaid",
        }
      }
    ]
  }
}
```

## ESLint

You can lint MDX with [ESLint][] using [`eslint-plugin-mdx`][eslint-plugin-mdx].
To integrate ESLint in Visual Studio Code, install the
[VS Code ESLint extension][vscode-eslint].

## Auto-close tags

If you want VS Code to automatically close tags while you type, install
[Auto Close Tag][] and configure it to also include the `mdx` language:

```jsonc
{
  "auto-close-tag.activationOnLanguage": [
    // …
    "mdx"
  ]
}
```

## Prettier

[Prettier][] supports MDX 1, but MDX 2 and 3
[are not officially supported][prettier issue] yet.
We recommend against formatting MDX files with Prettier.
To opt out, add the following line to your `.prettierignore` file:

```ignore
*.mdx
```

## mdxlint

You can lint files with [mdxlint][].
To integrate mdxlint in Visual Studio Code, install the
[VS Code mdxlint extension][vscode-mdxlint].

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

[MIT][] © [JounQin][]@[1stG.me][]

[1stg.me]: https://www.1stg.me

[auto close tag]: https://marketplace.visualstudio.com/items?itemName=formulahendry.auto-close-tag

[backers-badge]: https://opencollective.com/unified/backers/badge.svg

[build]: https://github.com/mdx-js/mdx-analyzer/actions

[build-badge]: https://github.com/mdx-js/mdx-analyzer/workflows/main/badge.svg

[chat]: https://github.com/mdx-js/mdx/discussions

[chat-badge]: https://img.shields.io/badge/chat-discussions-success.svg

[collective]: https://opencollective.com/unified

[coverage]: https://codecov.io/github/mdx-js/mdx-analyzer

[coverage-badge]: https://img.shields.io/codecov/c/github/mdx-js/mdx-analyzer/main.svg

[eslint]: https://eslint.org

[eslint-plugin-mdx]: https://github.com/mdx-js/eslint-mdx

[jounqin]: https://GitHub.com/JounQin

[jsdoc]: https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html

[marketplace]: https://marketplace.visualstudio.com/items?itemName=unifiedjs.vscode-mdx

[mdx]: https://mdxjs.com

[mdx content mapper]: https://github.com/mdx-js/mdx-analyzer/tree/main/packages/content-mapper

[mdx language server configurations]: https://github.com/mdx-js/mdx-analyzer/blob/main/packages/language-server#configuration

[mdx textmate grammar]: https://github.com/wooorm/markdown-tm-language

[mdxlint]: https://github.com/remcohaszing/mdxlint

[mit]: http://opensource.org/licenses/MIT

[openvsx]: https://open-vsx.org/extension/unifiedjs/vscode-mdx

[prettier]: https://prettier.io

[prettier issue]: https://github.com/prettier/prettier/issues/12209

[sponsor]: https://mdxjs.com/community/sponsor/

[sponsors-badge]: https://opencollective.com/unified/sponsors/badge.svg

[typescript]: https://www.typescriptlang.org

[vscode]: https://code.visualstudio.com

[vscode typescript]: https://marketplace.visualstudio.com/items?itemName=TypeScriptTeam.native-preview

[vscode-eslint]: https://github.com/microsoft/vscode-eslint

[vscode-mdxlint]: https://github.com/remcohaszing/vscode-mdxlint
