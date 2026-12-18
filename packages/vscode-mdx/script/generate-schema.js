#!/usr/bin/env node

/**
 * @import {JSONSchema} from 'vscode-json-languageservice'
 */

import {writeFile} from 'node:fs/promises'

// eslint-disable-next-line import-x/no-extraneous-dependencies
import markdownExtensions from 'markdown-extensions'

/**
 * @typedef Plugin
 * @property {string} name
 * @property {string} url
 * @property {JSONSchema} [options]
 */

/**
 * Create a markdown description for a plugin. This description has the plugin name and a link.
 *
 * @param {Plugin} plugin
 *   The plugin to describe.
 * @returns {string}
 *   The markdown description.
 */
function toMarkdownDescription(plugin) {
  return `[\`${plugin.name}\`](${plugin.url})`
}

/**
 * Turn an array of plugin information into a JSON schema.
 *
 * @param {string} description
 *   A description of the plugin array.
 * @param {Plugin[]} plugins
 *   The plugin information to transform.
 * @param {boolean} [loose]
 *   If true, allow arbritrary plugin names.
 * @returns {JSONSchema}
 *   The JSON schema.
 */
function toPluginItems(description, plugins, loose) {
  return {
    type: 'array',
    markdownDescription: description,
    items: {
      anyOf: [
        {
          enum: plugins.map((plugin) => plugin.name),
          markdownEnumDescriptions: plugins.map(toMarkdownDescription)
        },
        ...plugins.map(
          (plugin) =>
            /** @satisfies {JSONSchema} */ ({
              type: 'array',
              minItems: 1,
              items: [
                {
                  const: plugin.name,
                  markdownDescription: toMarkdownDescription(plugin)
                },
                plugin.options || {}
              ]
            })
        ),
        ...(loose
          ? [
              {
                type: 'string'
              },
              {
                type: 'array',
                minItems: 1,
                items: [
                  {
                    type: 'string'
                  }
                ]
              }
            ]
          : [])
      ]
    }
  }
}

const mdExtensions = markdownExtensions.map((ext) => `.${ext}`)

/** @type {JSONSchema['properties']} */
const properties = {
  checkCodeBlocks: {
    type: 'boolean',
    markdownDescription: `If enabled, code blocks with the following languages are type checked:

- \`cjs\`
- \`cts\`
- \`javascript\`
- \`javascriptreact\`
- \`js\`
- \`json\`
- \`jsonc\`
- \`jsx\`
- \`mjs\`
- \`mts\`
- \`ts\`
- \`tsx\`
- \`typescript\`
- \`typescriptreact\`

Note that you must enable \`allowJs\` or \`checkJs\` to allow type checking of JavaScript code blocks.
`
  },
  checkMdx: {
    type: 'boolean',
    markdownDescription: `If you didn’t specify \`checkJs\` in your compiler options, you can use this option to enable type
checking for MDX content. Note that you need to specify \`allowJs\` in the compiler options for this
to work.
`
  },
  mdExtensions: {
    type: 'array',
    default: mdExtensions,
    markdownDescription: `The MDX compiler compiles \`.mdx\` files to components, but it can also compile regular markdown
files. By default it uses the
[\`markdown-extensions\`](https://github.com/sindresorhus/markdown-extensions) to determine which file
to treat as markdown. You can use the \`mdExtensions\` field to override this.

Don’t forget to add any additional extensions you want to check to the [\`extensions\`](#extensions)
field as well.
`,
    items: {
      anyOf: [
        {
          type: 'string',
          pattern: '\\.\\w+$'
        },
        {
          enum: mdExtensions
        }
      ]
    }
  },
  preset: {
    markdownDescription:
      'A preset helps infer MDX props for some popular frameworks.',
    enum: ['@react-router/fs-routes', 'next'],
    markdownEnumDescriptions: [
      'Infer the props for [React Router](https://reactrouter.com)’s [file route conventions](https://reactrouter.com/how-to/file-route-conventions). This depends on the [route module type safety](https://reactrouter.com/how-to/route-module-type-safety).',
      'Infer the props for the [Next.js](https://nextjs.org) [App Router](https://nextjs.org/docs/app). This depends on the [route props helpers](https://nextjs.org/docs/app/getting-started/layouts-and-pages#route-props-helpers).'
    ]
  },
  providerImportSource: {
    type: 'string',
    markdownDescription: `This option allows you to define an MDX provider import source from which \`useMDXComponents\` is
imported. This is then used to type check the components you provide to your MDX files. This is
resolved relative to your \`tsconfig.json\` file.

Next.js supports the
[\`mdx-components\`](https://nextjs.org/docs/app/api-reference/file-conventions/mdx-components) file.
If you have this file, set this option to \`./mdx-components\` or \`./src/mdx-components\` respectively.

If you are using [\`@mdx-js/react\`](https://mdxjs.com/packages/react/),
[\`@mdx-js/preact\`](https://mdxjs.com/packages/preact/), or
[\`@mdx-js/vue\`](https://mdxjs.com/packages/vue/), you should ask yourself if you even need this
package. If you only use the provider in one place, you don’t. Instead, you can create a file named
\`mdx-components.tsx\` that exports a function named \`useMDXComponents\`:

\`\`\`tsx
import { Banner } from './components/banner'
import { Button } from './components/button'
import { Chart } from './components/chart'

const components = {
  Banner,
  Button,
  Chart
} as const

export function useMDXComponents(): typeof components {
  return components
}
\`\`\`

Now configure a [subpath import](https://nodejs.org/api/packages.html#subpath-imports) in your
\`package.json\` that points \`#mdx-components\` to this file. This will make your bundler and
TypeScript understand \`#mdx-components\` imports.

\`\`\`jsonc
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
\`\`\`

Now set the MDX option \`providerImportSource\` to \`#mdx-components\` in your bundler configuration,
such as [\`vite.config.js\`](https://vite.dev/config/) or
[\`webpack.config.js\`](https://webpack.js.org/configuration/). Also set this option in the content
mapper.

If you **must** use multiple providers or provide components dynamically in some other way, you can
have a look at TypeScript
[project references](https://www.typescriptlang.org/docs/handbook/project-references.html).
`
  },
  recmaPlugins: toPluginItems(
    'An array of recma plugin names or plugin tuples to use.',
    [
      {
        name: 'recma-export-filepath',
        url: 'https://github.com/remcohaszing/recma-export-filepath'
      }
    ]
  ),
  rehypePlugins: toPluginItems(
    'An array of rehype plugin names or plugin tuples to use.',
    [
      {
        name: '@stefanprobst/rehype-extract-toc',
        url: 'https://github.com/stefanprobst/rehype-extract-toc'
      },
      {
        name: 'rehype-mdx-title',
        url: 'https://github.com/remcohaszing/rehype-mdx-title'
      }
    ]
  ),
  remarkPlugins: toPluginItems(
    `An array of remark plugin names or plugin tuples to use. Currently the only supported transformer
plugin is [\`remark-mdx-frontmatter\`](https://github.com/remcohaszing/remark-mdx-frontmatter).

Additionally, remark plugins are supported that extend MDX at the parser level. If you use such
plugins, you must make sure they are installed in your \`node_modules\`. Some popular plugins are:

- [\`remark-directive\`](https://github.com/remarkjs/remark-directive)
- [\`remark-frontmatter\`](https://github.com/remarkjs/remark-frontmatter)
- [\`remark-gfm\`](https://github.com/remarkjs/remark-gfm)
- [\`remark-math\`](https://github.com/remarkjs/remark-math)
`,
    [
      {
        name: 'remark-directive',
        url: 'https://github.com/remarkjs/remark-directive'
      },
      {
        name: 'remark-frontmatter',
        url: 'https://github.com/remarkjs/remark-frontmatter'
      },
      {
        name: 'remark-gfm',
        url: 'https://github.com/remarkjs/remark-gfm'
      },
      {
        name: 'remark-math',
        url: 'https://github.com/remarkjs/remark-math'
      },
      {
        name: 'remark-mdx-frontmatter',
        url: 'https://github.com/remcohaszing/remark-mdx-frontmatter'
      }
    ],
    true
  )
}

/** @type {JSONSchema} */
const schema = {
  properties: {
    contentMappers: {
      type: 'array',
      items: {
        if: {
          required: ['package'],
          properties: {
            package: {
              const: '@mdx-js/content-mapper',
              markdownDescription:
                'A content mapper for [MDX](https://mdxjs.com) files.\n\nFor more information, see https://github.com/mdx-js/mdx-analyzer/tree/main/packages/content-mapper.'
            }
          }
        },
        then: {
          properties: {
            extensions: {
              type: 'array',
              markdownDescription:
                'Custom extensions to apply the content mapper to.',
              default: ['.mdx'],
              items: {
                anyOf: [
                  {
                    type: 'string',
                    pattern: '\\.\\w+$'
                  },
                  {
                    enum: ['.mdx', ...mdExtensions]
                  }
                ]
              }
            },
            options: {
              type: 'object',
              properties
            }
          }
        }
      }
    }
  }
}

await writeFile(
  new URL('../tsconfig.schema.json', import.meta.url),
  `${JSON.stringify(schema, undefined, 2)}\n`
)
