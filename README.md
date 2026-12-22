<h1 align="center">Plugin Elementary</h1>

<p align="center">
  <a href="https://www.repostatus.org/#active"><img src="https://www.repostatus.org/badges/latest/active.svg" alt="Project Status: Active"></a>
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/license-GPL--2.0--or--later-blue.svg" alt="License: GPL-2.0-or-later"></a>
  <img src="https://img.shields.io/badge/PHP-8.2%2B-777bb4.svg" alt="PHP 8.2+">
  <img src="https://img.shields.io/badge/Node-24-5fa04e.svg" alt="Node 24">
</p>

<p align="center">
  Starter for a WordPress features plugin: the plugin that holds a site's
  post types, taxonomies, blocks, REST endpoints, settings and admin pages,
  shortcodes, user roles, cron jobs and WP-CLI commands.
</p>

---

A new client plugin starts from this repository's structure, examples, asset build, checks and CI. It depends on:

- [`rtcamp/wp-primitives`](https://github.com/rtCamp/wp-primitives) (Composer): the base classes, loaders and utilities that every class in `inc/` builds on. Its API is documented in [its own docs](https://github.com/rtCamp/wp-primitives/tree/v2.1.0/docs).
- [`@rtcamp/wp-tooling`](https://github.com/rtCamp/wp-tooling) (npm): `npm run init`, `npx wp-tooling add`, the shared lint configs and the release scripts.
- [`rtCamp/wp-shared-workflows`](https://github.com/rtCamp/wp-shared-workflows): the reusable CI jobs that `.github/workflows/test-measure.yml` calls.

`Project Name`, `project-name` and `Project_Name` are placeholders; `npm run init` renames them.

## Get started

```bash
composer create-project rtcamp/plugin-elementary my-plugin
```

Or clone this repository. Then follow [Getting Started](docs/getting-started.md) to install, name the plugin and run it in a local WordPress site.

## What is included

- Infrastructure every project keeps: bootstrap and loader, asset registration, overridable templates and components, a logger, an encryption service, activation and deactivation handling, and PHPUnit, PHPCS, PHPStan, ESLint and Stylelint configs.
- Twelve example sets, one per feature area: post types, taxonomies, blocks, REST, WP-CLI, cron, settings pages, admin pages, user roles, shortcodes, cache and transients. Each has tests. Init keeps or removes each set.
- Two optional development features: HMR live reload (on by default) and Tailwind CSS.

[Included features](docs/features.md) says where each one lives.

## Documentation

| Task | Guide |
| --- | --- |
| Name the plugin and choose what ships | [Initialization](docs/initialization.md) |
| Run WordPress locally, check a change, build a zip | [Local development](docs/local-development.md) |
| See what the starter provides | [Included features](docs/features.md) |
| Generate a class with its test | [Scaffolding](docs/scaffolding.md) |
| Add blocks, scripts or styles | [Blocks and assets](docs/blocks-and-assets.md) |
| Write a class by hand | [Development guide](DEVELOPMENT.md) |
| Contribute to this starter | [Contributing](CONTRIBUTING.md) |

[AGENTS.md](AGENTS.md) holds the conventions for coding assistants; `CLAUDE.md` imports it. The skills in [`.claude/skills/`](.claude/skills/) run init (`/init`), add a class with its tests (`/scaffold`) and add tooling (`/setup`). The Copilot prompts in [`.github/prompts/`](.github/prompts/) point to the same skills. [`.github/copilot-instructions.md`](.github/copilot-instructions.md) holds the instructions for Copilot code review.

## Folder structure

```
project-name-features.php    # entry: constants, Autoloader::autoload(), Main::get_instance()
inc/                         # PSR-4 root: Project_Name\Features\ is inc/
  Autoloader.php             # loads vendor/autoload.php; shows an admin notice if it is missing
  Main.php                   # Main::CLASSES lists everything the plugin loads
  Core/                      # always loaded: Assets, PluginSetup, Components, Templates, Encryption, Logger
  Helpers/Util.php           # static helpers
  Modules/                   # one module per feature area; its classes are in the matching folder
src/{blocks,css,js}/         # sources, built into assets/build/
templates/                   # templates a theme can override
tests/php/                   # PHPUnit, one <Name>Test.php per module or core class
tests/js/                    # Jest
bin/                         # init wrapper, scaffold config, block scaffolder, helper scripts
docs/                        # these guides; docs/internal/ is for maintainers of this starter
```

Init can remove the example folders; see [Included features](docs/features.md#supplied-examples).

## License

[GPL-2.0-or-later](LICENSE.md)

<p align="center">
  <a href="https://rtcamp.com"><img src="https://n8e0ka87m9.gdcdn.us/kfnbt046p8/GitHub_Banner.webp" alt="rtCamp — high-performance enterprise WordPress" width="100%"></a>
</p>
