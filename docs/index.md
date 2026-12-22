# Plugin Elementary

Starter for a WordPress features plugin. Start with [Getting Started](getting-started.md).

## What comes from where

This repository owns the plugin's layout, examples, build and checks. Shared rtCamp packages provide the rest.

| Piece | Provides | Docs |
| --- | --- | --- |
| This starter | Plugin layout, `Main::CLASSES`, modules, example classes, asset build, tests, CI caller | These guides |
| [`rtcamp/wp-primitives`](https://github.com/rtCamp/wp-primitives/blob/v2.1.0/docs/index.md) | `Registrable`, `Loader`, `Container`, the `Abstract*` base classes, asset, component and template loaders, `Cache`, `Transients`, `Encryptor`, `Logger` | Framework docs, linked from each guide |
| [`@rtcamp/wp-tooling`](https://github.com/rtCamp/wp-tooling/blob/main/node-packages/wp-tooling/README.md) | The `npm run init` engine, `npx wp-tooling add` scaffolds, shared ESLint and Stylelint configs, release scripts | wp-tooling docs |
| [`rtCamp/wp-shared-workflows`](https://github.com/rtCamp/wp-shared-workflows) | Reusable lint, test and build workflows | wp-shared-workflows docs |

## CLI or assistant

Both tasks below can be run from the command line or through the Claude Code skills (`/init`, `/scaffold`).

- `npm run init` or `/init` names the plugin and picks the example sets and optional features. Run it once per project; see [Initialization](initialization.md).
- `npx wp-tooling add` or `/scaffold` adds one class (a post type, REST controller, block, CLI command and so on). With the CLI you add it to its module yourself; `/scaffold` does that and writes the tests first. See [Scaffolding](scaffolding.md).

| Task | Guide |
| --- | --- |
| Create a plugin and see it running | [Getting Started](getting-started.md) |
| Understand the init prompts or change options later | [Initialization](initialization.md) |
| Run WordPress, check a change, build a zip | [Local development](local-development.md) |
| Find the supplied infrastructure and examples | [Included features](features.md) |
| Generate a class with its test | [Scaffolding](scaffolding.md) |
| Add blocks, scripts or styles | [Blocks and assets](blocks-and-assets.md) |
| Write a class by hand | [Development guide](../DEVELOPMENT.md) |
| Live reload and block HMR, Tailwind | [HMR](hmr.md), [Tailwind](tailwind.md) |
| Work on this starter | [Contributing](../CONTRIBUTING.md), [maintainer guidance](internal/README.md) |

## Commands

| Task | Command |
| --- | --- |
| Name the plugin | `npm run init` or `/init <brief>` |
| Show identity and feature state | `npm run init -- --list` |
| Generate a class | `npx wp-tooling add wp/<kind> ...` or `/scaffold <description>` |
| Start or stop WordPress | `npm run wp-env start`, `npm run wp-env stop` |
| Watch or build assets | `npm start`, `npm run build:prod` |
| PHP tests | `npm run test:php` |
| PHP checks | `composer lint && composer phpstan` |
| JS and CSS checks | `npm run lint:js && npm run lint:css && npm run test:js` |
