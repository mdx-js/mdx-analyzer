# @mdx-js/language-server

## 0.9.0

### Minor Changes

- [`2003c96`](https://github.com/mdx-js/mdx-analyzer/commit/2003c966bb07d5fbd5fd4e7b1ff581fc85462a6f) - The package export now exposes the request types. It no longer points to the language server binary.

### Patch Changes

- Updated dependencies [[`e353af0`](https://github.com/mdx-js/mdx-analyzer/commit/e353af0283e463be00e1e6a3b3f5d71c10093649), [`e353af0`](https://github.com/mdx-js/mdx-analyzer/commit/e353af0283e463be00e1e6a3b3f5d71c10093649)]:
  - @mdx-js/language-service@0.10.0

## 0.8.0

### Minor Changes

- [`4f7afdf`](https://github.com/mdx-js/mdx-analyzer/commit/4f7afdf7734e35e87acc77a6622bf282931ebdf4) - Add support for markdown files, not just MDX.

- [`4f7afdf`](https://github.com/mdx-js/mdx-analyzer/commit/4f7afdf7734e35e87acc77a6622bf282931ebdf4) - Don’t process documents that contain unsupported languages.

- [`4f7afdf`](https://github.com/mdx-js/mdx-analyzer/commit/4f7afdf7734e35e87acc77a6622bf282931ebdf4) - Add the new server to client request type `mdx/fs/readFile`.

### Patch Changes

- [`9a4c2e4`](https://github.com/mdx-js/mdx-analyzer/commit/9a4c2e4a2c96caa49bedb408323dad85ac6e92c2) - Add support for folding directives.

- [`4f7afdf`](https://github.com/mdx-js/mdx-analyzer/commit/4f7afdf7734e35e87acc77a6622bf282931ebdf4) - Add support for completions of IDs from external files.
- Updated dependencies [[`4f7afdf`](https://github.com/mdx-js/mdx-analyzer/commit/4f7afdf7734e35e87acc77a6622bf282931ebdf4), [`9a4c2e4`](https://github.com/mdx-js/mdx-analyzer/commit/9a4c2e4a2c96caa49bedb408323dad85ac6e92c2), [`4f7afdf`](https://github.com/mdx-js/mdx-analyzer/commit/4f7afdf7734e35e87acc77a6622bf282931ebdf4), [`4f7afdf`](https://github.com/mdx-js/mdx-analyzer/commit/4f7afdf7734e35e87acc77a6622bf282931ebdf4), [`4f7afdf`](https://github.com/mdx-js/mdx-analyzer/commit/4f7afdf7734e35e87acc77a6622bf282931ebdf4)]:
  - @mdx-js/language-service@0.9.0

## 0.7.2

### Patch Changes

- [`4307a33`](https://github.com/mdx-js/mdx-analyzer/commit/4307a33c1b647335c0d6026caad29154704dcb9b) - Implement document symbols.
- Updated dependencies [[`4307a33`](https://github.com/mdx-js/mdx-analyzer/commit/4307a33c1b647335c0d6026caad29154704dcb9b)]:
  - @mdx-js/language-service@0.8.2

## 0.7.1

### Patch Changes

- Updated dependencies [[`2aa6316`](https://github.com/mdx-js/mdx-analyzer/commit/2aa63163cdf622747c09b3a0dfc7f713dcdeb0a7), [`6eaf6c1`](https://github.com/mdx-js/mdx-analyzer/commit/6eaf6c1542f5126d0c4dacb895933bd0353ed6fb), [`578aac1`](https://github.com/mdx-js/mdx-analyzer/commit/578aac1c5b2fed7e256864e31e6ffd9eea67a683)]:
  - @mdx-js/language-service@0.8.1

## 0.7.0

### Minor Changes

- [#538](https://github.com/mdx-js/mdx-analyzer/pull/538) [`2af6456`](https://github.com/mdx-js/mdx-analyzer/commit/2af6456677b101be865882af1ad87ab9f97f27df) - Completely remove TypeScript support.
  Use the content mapper instead.

- [#552](https://github.com/mdx-js/mdx-analyzer/pull/552) [`bd0a9b1`](https://github.com/mdx-js/mdx-analyzer/commit/bd0a9b1a12c9c65a16f73addfd419d066ac3d8df) - Use the new language service.

- [`2d2f607`](https://github.com/mdx-js/mdx-analyzer/commit/2d2f607f2e74df37db5f3af2c4f4114263e8d6c4) - Remove support for Node.js 20.

- [#535](https://github.com/mdx-js/mdx-analyzer/pull/535) [`c92c62d`](https://github.com/mdx-js/mdx-analyzer/commit/c92c62d0e4d09f61b6422116e8af64b39d4c87cc) - Remove type checking support.
  Use the content mapper instead.

- [#552](https://github.com/mdx-js/mdx-analyzer/pull/552) [`bd0a9b1`](https://github.com/mdx-js/mdx-analyzer/commit/bd0a9b1a12c9c65a16f73addfd419d066ac3d8df) - Update to LSP version 3.18.

### Patch Changes

- Updated dependencies [[`2d2f607`](https://github.com/mdx-js/mdx-analyzer/commit/2d2f607f2e74df37db5f3af2c4f4114263e8d6c4), [`bd0a9b1`](https://github.com/mdx-js/mdx-analyzer/commit/bd0a9b1a12c9c65a16f73addfd419d066ac3d8df)]:
  - @mdx-js/language-service@0.8.0

## 0.6.4

### Patch Changes

- Updated dependencies [[`d0759c1`](https://github.com/mdx-js/mdx-analyzer/commit/d0759c104f51c732a15a4a06a7441aaa8763dda3)]:
  - @mdx-js/language-service@0.7.4

## 0.6.3

### Patch Changes

- [#515](https://github.com/mdx-js/mdx-analyzer/pull/515) [`3f266d4`](https://github.com/mdx-js/mdx-analyzer/commit/3f266d4fda5750c1d8a3cdd0e37d263bb6a03566) Thanks [@guyutongxue](https://github.com/guyutongxue)! - Make Markdown syntax nodes typed with `JSX.IntrinsicElements`.

- Updated dependencies [[`3f266d4`](https://github.com/mdx-js/mdx-analyzer/commit/3f266d4fda5750c1d8a3cdd0e37d263bb6a03566)]:
  - @mdx-js/language-service@0.7.3

## 0.6.2

### Patch Changes

- [`456687a`](https://github.com/mdx-js/mdx-analyzer/commit/456687a032f757ea007fdd6450b2534b74dd0c8d) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Update Volar dependencies

- Updated dependencies [[`456687a`](https://github.com/mdx-js/mdx-analyzer/commit/456687a032f757ea007fdd6450b2534b74dd0c8d)]:
  - @mdx-js/language-service@0.7.2

## 0.6.1

### Patch Changes

- [#505](https://github.com/mdx-js/mdx-analyzer/pull/505) [`f55d647`](https://github.com/mdx-js/mdx-analyzer/commit/f55d6471224c5df25d7d4a71c5c4806cd06e6859) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Replace jiti with native require.

- [#507](https://github.com/mdx-js/mdx-analyzer/pull/507) [`2e69f94`](https://github.com/mdx-js/mdx-analyzer/commit/2e69f9483fc333994f626f25f14655298cf0172a) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Fix organizing imports

- Updated dependencies [[`2e69f94`](https://github.com/mdx-js/mdx-analyzer/commit/2e69f9483fc333994f626f25f14655298cf0172a)]:
  - @mdx-js/language-service@0.7.1

## 0.6.0

### Minor Changes

- [#499](https://github.com/mdx-js/mdx-analyzer/pull/499) [`d440c79`](https://github.com/mdx-js/mdx-analyzer/commit/d440c794badd83ba100e86cde9c19c819005116b) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Remove support for Node.js 18

- [#500](https://github.com/mdx-js/mdx-analyzer/pull/500) [`48d74c8`](https://github.com/mdx-js/mdx-analyzer/commit/48d74c8147c1d5fc6d5c079d06f8d6076939afd6) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Use jiti to load ESM synchronously

### Patch Changes

- [#491](https://github.com/mdx-js/mdx-analyzer/pull/491) [`8f6c987`](https://github.com/mdx-js/mdx-analyzer/commit/8f6c9875647f203f8ebe693cb3603fc94f84d42e) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Enhance support for auto-imports

- [#501](https://github.com/mdx-js/mdx-analyzer/pull/501) [`9b3b9ce`](https://github.com/mdx-js/mdx-analyzer/commit/9b3b9ce426c614760441f35e27d1f4ddf9f26c80) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Add support for `recma-export-filepath`, `rehype-mdx-title`, and `remark-mdx-frontmatter`

- Updated dependencies [[`d440c79`](https://github.com/mdx-js/mdx-analyzer/commit/d440c794badd83ba100e86cde9c19c819005116b), [`9b3b9ce`](https://github.com/mdx-js/mdx-analyzer/commit/9b3b9ce426c614760441f35e27d1f4ddf9f26c80), [`8f6c987`](https://github.com/mdx-js/mdx-analyzer/commit/8f6c9875647f203f8ebe693cb3603fc94f84d42e), [`9b3b9ce`](https://github.com/mdx-js/mdx-analyzer/commit/9b3b9ce426c614760441f35e27d1f4ddf9f26c80), [`48d74c8`](https://github.com/mdx-js/mdx-analyzer/commit/48d74c8147c1d5fc6d5c079d06f8d6076939afd6)]:
  - @mdx-js/language-service@0.7.0

## 0.5.2

### Patch Changes

- [`0693cd2`](https://github.com/mdx-js/mdx-analyzer/commit/0693cd24b8c2857d71ab1a49970f8e4e216fb1c2) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Update dev dependencies

- Updated dependencies [[`4aca67f`](https://github.com/mdx-js/mdx-analyzer/commit/4aca67fd6e19e91175829aea68cfa92cb0bf33d4)]:
  - @mdx-js/language-service@0.6.2

## 0.5.1

### Patch Changes

- Updated dependencies [[`b2e9706`](https://github.com/mdx-js/mdx-analyzer/commit/b2e970609b7c3cf8516d62ca78c43f24d993cdba)]:
  - @mdx-js/language-service@0.6.1

## 0.5.0

### Minor Changes

- [#473](https://github.com/mdx-js/mdx-analyzer/pull/473) [`2854c38`](https://github.com/mdx-js/mdx-analyzer/commit/2854c38ceaf9202a9a3aa5ae33e50ca2a8c41f1e) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Convert the custom MDX syntax toggle request types into LSP commands.

### Patch Changes

- [#478](https://github.com/mdx-js/mdx-analyzer/pull/478) [`3b135e8`](https://github.com/mdx-js/mdx-analyzer/commit/3b135e82607f0d5d19f9cf27e6bb465543c7c841) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Use an asterisk to toggle emphasis

- [#477](https://github.com/mdx-js/mdx-analyzer/pull/477) [`ed87d22`](https://github.com/mdx-js/mdx-analyzer/commit/ed87d226bdc18afb60332bc55f0fd687efd98d42) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Use two tildes to toggle delete syntax

- Updated dependencies [[`3b135e8`](https://github.com/mdx-js/mdx-analyzer/commit/3b135e82607f0d5d19f9cf27e6bb465543c7c841), [`ed87d22`](https://github.com/mdx-js/mdx-analyzer/commit/ed87d226bdc18afb60332bc55f0fd687efd98d42), [`2854c38`](https://github.com/mdx-js/mdx-analyzer/commit/2854c38ceaf9202a9a3aa5ae33e50ca2a8c41f1e)]:
  - @mdx-js/language-service@0.6.0

## 0.4.10

### Patch Changes

- [#460](https://github.com/mdx-js/mdx-analyzer/pull/460) [`163f4bc`](https://github.com/mdx-js/mdx-analyzer/commit/163f4bc8368122fb97ff1d7c7a52f9edecd265a8) Thanks [@johnsoncodehk](https://github.com/johnsoncodehk)! - Update to Volar 2.4

- Updated dependencies [[`163f4bc`](https://github.com/mdx-js/mdx-analyzer/commit/163f4bc8368122fb97ff1d7c7a52f9edecd265a8)]:
  - @mdx-js/language-service@0.5.8

## 0.4.9

### Patch Changes

- [#450](https://github.com/mdx-js/mdx-analyzer/pull/450) [`9767738`](https://github.com/mdx-js/mdx-analyzer/commit/976773851618fcc2018671d56d7902216873ceb6) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Solve a regression caused by TypeScript 5.5

- [#446](https://github.com/mdx-js/mdx-analyzer/pull/446) [`044776e`](https://github.com/mdx-js/mdx-analyzer/commit/044776e8e156cb5fd42e4f016215b9eefec894bd) Thanks [@johnsoncodehk](https://github.com/johnsoncodehk)! - Update to Volar 2.3.

- Updated dependencies [[`9767738`](https://github.com/mdx-js/mdx-analyzer/commit/976773851618fcc2018671d56d7902216873ceb6), [`044776e`](https://github.com/mdx-js/mdx-analyzer/commit/044776e8e156cb5fd42e4f016215b9eefec894bd)]:
  - @mdx-js/language-service@0.5.7

## 0.4.8

### Patch Changes

- [#448](https://github.com/mdx-js/mdx-analyzer/pull/448) [`52e38fa`](https://github.com/mdx-js/mdx-analyzer/commit/52e38fad3d1062eabb4ec19580e805cb889f79bb) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Fix virtual code if a child of a JSX node starts with a `>` character.

- Updated dependencies [[`52e38fa`](https://github.com/mdx-js/mdx-analyzer/commit/52e38fad3d1062eabb4ec19580e805cb889f79bb)]:
  - @mdx-js/language-service@0.5.6

## 0.4.7

### Patch Changes

- [`0e2e0e7`](https://github.com/mdx-js/mdx-analyzer/commit/0e2e0e7f373eda12a38af0a7ab3b3f816efffdd4) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Fix resolving remark plugins specified in `tsconfig.json`

- [`d6f3b3e`](https://github.com/mdx-js/mdx-analyzer/commit/d6f3b3e64987c57a1b13175926d1a01c686fb863) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Support path completions in image and link references

## 0.4.6

### Patch Changes

- [`ea9d83b`](https://github.com/mdx-js/mdx-analyzer/commit/ea9d83b6274009eb48b0ccf5355939bd8004fd37) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Update Volar services to 0.0.46

## 0.4.5

### Patch Changes

- [#440](https://github.com/mdx-js/mdx-analyzer/pull/440) [`e547052`](https://github.com/mdx-js/mdx-analyzer/commit/e5470527213c7401042697cc57945f3226dc4a01) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Fix resolving MDX options from `tsconfig.json`.

- [#437](https://github.com/mdx-js/mdx-analyzer/pull/437) [`a7bf12f`](https://github.com/mdx-js/mdx-analyzer/commit/a7bf12f9bf6dcc0005af31bfd52e477e4995bb70) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Update to Volar services 0.0.45

## 0.4.4

### Patch Changes

- [#432](https://github.com/mdx-js/mdx-analyzer/pull/432) [`7b7c0ae`](https://github.com/mdx-js/mdx-analyzer/commit/7b7c0ae49b3e8d6a413cc694b1a590d712c97fde) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Avoid redundant file watchers when TypeScript is disabled.

## 0.4.3

### Patch Changes

- [#430](https://github.com/mdx-js/mdx-analyzer/pull/430) [`ec5191f`](https://github.com/mdx-js/mdx-analyzer/commit/ec5191ff203032fd966ac01bb8ef375d8edb9756) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Update to `load-plugin` 6

- [#431](https://github.com/mdx-js/mdx-analyzer/pull/431) [`186af69`](https://github.com/mdx-js/mdx-analyzer/commit/186af697b6244f2d3fac0707570c4753d925dd42) Thanks [@johnsoncodehk](https://github.com/johnsoncodehk)! - Update to Volar 2.2.

- Updated dependencies [[`dcb89a9`](https://github.com/mdx-js/mdx-analyzer/commit/dcb89a9202449b28ae1cfb079b3f82ec9ba41afc), [`186af69`](https://github.com/mdx-js/mdx-analyzer/commit/186af697b6244f2d3fac0707570c4753d925dd42)]:
  - @mdx-js/language-service@0.5.5

## 0.4.2

### Patch Changes

- [#419](https://github.com/mdx-js/mdx-analyzer/pull/419) [`d56454d`](https://github.com/mdx-js/mdx-analyzer/commit/d56454d7bdec95b3d6da2ea28a5e693550ea8890) Thanks [@johnsoncodehk](https://github.com/johnsoncodehk)! - Use syntax-only TypeScript service plugin.

## 0.4.1

### Patch Changes

- [`c1be27c`](https://github.com/mdx-js/mdx-analyzer/commit/c1be27c62d5741bd7938c6f80e86ff4c0c6b4418) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Always enable the Volar TypeScript service.

- Updated dependencies [[`712f007`](https://github.com/mdx-js/mdx-analyzer/commit/712f007f459c2c8d3a25c8cab83176d97ecc8e89), [`712f007`](https://github.com/mdx-js/mdx-analyzer/commit/712f007f459c2c8d3a25c8cab83176d97ecc8e89)]:
  - @mdx-js/language-service@0.5.4

## 0.4.0

### Minor Changes

- [#371](https://github.com/mdx-js/mdx-analyzer/pull/371) [`7539a98`](https://github.com/mdx-js/mdx-analyzer/commit/7539a980ed08d625108bce93ebdfb6173e697891) Thanks [@johnsoncodehk](https://github.com/johnsoncodehk)! - Disable TypeScript support by default. The user can opt-in to TypeScript support by explicitly enabling the `typescript.enable` compiler option.

## 0.3.3

### Patch Changes

- [#402](https://github.com/mdx-js/mdx-analyzer/pull/402) [`cd59565`](https://github.com/mdx-js/mdx-analyzer/commit/cd59565dcc284adcebe738407e62022150bbca81) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Support custom components provided via a provider

- [#404](https://github.com/mdx-js/mdx-analyzer/pull/404) [`1eef65c`](https://github.com/mdx-js/mdx-analyzer/commit/1eef65c8a63b42aacf524189067b6c29aaae9e86) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Update the documentation.

- Updated dependencies [[`cd59565`](https://github.com/mdx-js/mdx-analyzer/commit/cd59565dcc284adcebe738407e62022150bbca81), [`1eef65c`](https://github.com/mdx-js/mdx-analyzer/commit/1eef65c8a63b42aacf524189067b6c29aaae9e86)]:
  - @mdx-js/language-service@0.5.3

## 0.3.2

### Patch Changes

- [#396](https://github.com/mdx-js/mdx-analyzer/pull/396) [`3b6c5a8`](https://github.com/mdx-js/mdx-analyzer/commit/3b6c5a8964f2dddb9b4d6b7ec8d304b506cc5cee) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Support the `components` prop for MDX JSX tags and JSX expressions.

- [`c1277b2`](https://github.com/mdx-js/mdx-analyzer/commit/c1277b22d8760ffa9ff999d2444c929c5cab81e9) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Support formatting of MDX ESM

- Updated dependencies [[`3b6c5a8`](https://github.com/mdx-js/mdx-analyzer/commit/3b6c5a8964f2dddb9b4d6b7ec8d304b506cc5cee), [`c1277b2`](https://github.com/mdx-js/mdx-analyzer/commit/c1277b22d8760ffa9ff999d2444c929c5cab81e9)]:
  - @mdx-js/language-service@0.5.2

## 0.3.1

### Patch Changes

- [#388](https://github.com/mdx-js/mdx-analyzer/pull/388) [`3069af7`](https://github.com/mdx-js/mdx-analyzer/commit/3069af7ade2feea2a65ad9ddcf241ceec55ec314) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Update to Volar 2 stable.

- [#391](https://github.com/mdx-js/mdx-analyzer/pull/391) [`2b29d7a`](https://github.com/mdx-js/mdx-analyzer/commit/2b29d7a30c624e2115bd7f0c6c64846f9f1ab741) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Avoid duplication when organizing imports.

- Updated dependencies [[`3069af7`](https://github.com/mdx-js/mdx-analyzer/commit/3069af7ade2feea2a65ad9ddcf241ceec55ec314), [`2b29d7a`](https://github.com/mdx-js/mdx-analyzer/commit/2b29d7a30c624e2115bd7f0c6c64846f9f1ab741)]:
  - @mdx-js/language-service@0.5.1

## 0.3.0

### Minor Changes

- [`46bfd50`](https://github.com/mdx-js/mdx-analyzer/commit/46bfd50323f7d63037a99aea454c0cb67f1a4176) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Add customization options for markdown validation.

- [#384](https://github.com/mdx-js/mdx-analyzer/pull/384) [`b9a910e`](https://github.com/mdx-js/mdx-analyzer/commit/b9a910e4d9e87535e2973f2d7b5704d0489bc2e0) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Support the commands `mdx/toggleDelete`, `mdx/toggleEmphasis`, `mdx/toggleInlineCode`, and `mdx/toggleStrong`.

### Patch Changes

- [#387](https://github.com/mdx-js/mdx-analyzer/pull/387) [`4070c63`](https://github.com/mdx-js/mdx-analyzer/commit/4070c6374cb55caa64fdda697ee56b9328c6038d) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Support `tsconfig.json` option `mdx.checkMdx`

- [`46bfd50`](https://github.com/mdx-js/mdx-analyzer/commit/46bfd50323f7d63037a99aea454c0cb67f1a4176) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Update to Volar 2.0.0-alpha.14.

- [#381](https://github.com/mdx-js/mdx-analyzer/pull/381) [`ceb9a0b`](https://github.com/mdx-js/mdx-analyzer/commit/ceb9a0b587e9b0cd236a5e465c2aa1b24650a803) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Implement Volar’s document drop edits

- Updated dependencies [[`135f633`](https://github.com/mdx-js/mdx-analyzer/commit/135f6339d345a191e4bfbdb25450813cbf446152), [`4070c63`](https://github.com/mdx-js/mdx-analyzer/commit/4070c6374cb55caa64fdda697ee56b9328c6038d), [`46bfd50`](https://github.com/mdx-js/mdx-analyzer/commit/46bfd50323f7d63037a99aea454c0cb67f1a4176), [`b9a910e`](https://github.com/mdx-js/mdx-analyzer/commit/b9a910e4d9e87535e2973f2d7b5704d0489bc2e0), [`ceb9a0b`](https://github.com/mdx-js/mdx-analyzer/commit/ceb9a0b587e9b0cd236a5e465c2aa1b24650a803)]:
  - @mdx-js/language-service@0.5.0

## 0.2.2

### Patch Changes

- [#374](https://github.com/mdx-js/mdx-analyzer/pull/374) [`b6b641dd05621d4819d3ac2d917cda0ecb385813`](https://github.com/mdx-js/mdx-analyzer/commit/b6b641dd05621d4819d3ac2d917cda0ecb385813) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Report syntax errors.

- [#377](https://github.com/mdx-js/mdx-analyzer/pull/377) [`000db8cd1a15e7ed2723bd75a2871a92da1955aa`](https://github.com/mdx-js/mdx-analyzer/commit/000db8cd1a15e7ed2723bd75a2871a92da1955aa) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Support await expressions.

- Updated dependencies [[`81a69692bc96c7588d3531a9b6ea81a833f5738b`](https://github.com/mdx-js/mdx-analyzer/commit/81a69692bc96c7588d3531a9b6ea81a833f5738b), [`b6b641dd05621d4819d3ac2d917cda0ecb385813`](https://github.com/mdx-js/mdx-analyzer/commit/b6b641dd05621d4819d3ac2d917cda0ecb385813), [`000db8cd1a15e7ed2723bd75a2871a92da1955aa`](https://github.com/mdx-js/mdx-analyzer/commit/000db8cd1a15e7ed2723bd75a2871a92da1955aa), [`d808f9cb1a53405fc8fc474ecfc87eba55418aa0`](https://github.com/mdx-js/mdx-analyzer/commit/d808f9cb1a53405fc8fc474ecfc87eba55418aa0), [`98d71d6e6cc439efa289097b134f843c1ad73299`](https://github.com/mdx-js/mdx-analyzer/commit/98d71d6e6cc439efa289097b134f843c1ad73299)]:
  - @mdx-js/language-service@0.4.0

## 0.2.1

### Patch Changes

- [#364](https://github.com/mdx-js/mdx-analyzer/pull/364) [`423bf184d88789b7f2a519f7a48d981f38756b0f`](https://github.com/mdx-js/mdx-analyzer/commit/423bf184d88789b7f2a519f7a48d981f38756b0f) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Disable formatting

- Updated dependencies [[`de0c819acaeb79fc0b29515f6c73690e300510d3`](https://github.com/mdx-js/mdx-analyzer/commit/de0c819acaeb79fc0b29515f6c73690e300510d3), [`ee4439ac31d183e473754c5fdcba07bb3861d373`](https://github.com/mdx-js/mdx-analyzer/commit/ee4439ac31d183e473754c5fdcba07bb3861d373), [`423bf184d88789b7f2a519f7a48d981f38756b0f`](https://github.com/mdx-js/mdx-analyzer/commit/423bf184d88789b7f2a519f7a48d981f38756b0f)]:
  - @mdx-js/language-service@0.3.0

## 0.2.0

### Minor Changes

- [#344](https://github.com/mdx-js/mdx-analyzer/pull/344) [`d48c926`](https://github.com/mdx-js/mdx-analyzer/commit/d48c926b2a5c21cc764a865f18ea6cb7ff18daad) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Update to MDX 3

- [#340](https://github.com/mdx-js/mdx-analyzer/pull/340) [`045458d`](https://github.com/mdx-js/mdx-analyzer/commit/045458d1e43909207837bf6e3c6782367c2b70a8) Thanks [@remcohaszing](https://github.com/remcohaszing)! - The language server and Visual Studio Code extension are now based on [Volar](https://volarjs.dev).

### Patch Changes

- Updated dependencies [[`045458d`](https://github.com/mdx-js/mdx-analyzer/commit/045458d1e43909207837bf6e3c6782367c2b70a8), [`d48c926`](https://github.com/mdx-js/mdx-analyzer/commit/d48c926b2a5c21cc764a865f18ea6cb7ff18daad), [`045458d`](https://github.com/mdx-js/mdx-analyzer/commit/045458d1e43909207837bf6e3c6782367c2b70a8)]:
  - @mdx-js/language-service@0.2.0

## 0.1.0

### Minor Changes

- [#316](https://github.com/mdx-js/mdx-analyzer/pull/316) [`5a04247`](https://github.com/mdx-js/mdx-analyzer/commit/5a0424707eef03a24aa15dffade882d118d55421) Thanks [@remcohaszing](https://github.com/remcohaszing)! - Initial release.

### Patch Changes

- Updated dependencies [[`5a04247`](https://github.com/mdx-js/mdx-analyzer/commit/5a0424707eef03a24aa15dffade882d118d55421)]:
  - @mdx-js/language-service@0.1.0
