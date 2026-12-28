import {defineConfig} from 'rolldown'

export default defineConfig({
  external: 'vscode',
  platform: 'node',
  output: {
    cleanDir: true,
    minify: true
  },
  input: {
    extension: './src/extension.js',
    'mdx-content-mapper': '@mdx-js/content-mapper/lib/server.js',
    'mdx-language-server': '.bin/mdx-language-server',
    'remark-frontmatter': './src/remark-frontmatter.js',
    'remark-gfm': './src/remark-gfm.js'
  }
})
