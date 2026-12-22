# Initialize and manage the plugin

`npm run init` turns the starter into a named plugin and records your choices. Later runs change the identity and optional features. [`bin/init.js`](../bin/init.js) wraps the init engine from `@rtcamp/wp-tooling`, and [`bin/scaffold.config.js`](../bin/scaffold.config.js) configures it.

## Before init

Install the dependencies first ([Getting Started](getting-started.md#2-install-dependencies)); the engine is in `node_modules/@rtcamp/wp-tooling`. Then check that the working tree is clean:

```bash
git status --short
```

Init rewrites and deletes files in place, and Git is the only undo.

## CLI or AI

`npm run init` runs the interactive wizard, or takes flags for a scripted run. The `/init` skill (also `.github/prompts/init.prompt.md` for Copilot) installs dependencies if you agree, runs the same engine with flags, and can pass a feature brief on to `/scaffold`.

## What the wizard asks

1. Name the plugin. A first run has no `.wp-scaffold.json`, so init starts in setup mode.
2. Review the identity. Accept the derived values or edit any field. For `Acme Content` the review screen shows:

   | Field | Value |
   | --- | --- |
   | Plugin Name | `Acme Content` |
   | Version | `1.0.0` by default |
   | Text Domain | `acme-content` |
   | Package | `rtcamp/acme-content-features` |
   | Namespace | `Acme_Content\Features` (tests: `Acme_Content\Features\Tests`) |
   | Function Prefix | `acme_content_` |
   | Constant Prefix | `ACME_CONTENT` |

   `.wp-scaffold.json` stores these values. The generated code adds `-features`: plugin header `Acme Content Features`, text domain `acme-content-features`, prefixes `acme_content_features_` and `ACME_CONTENT_FEATURES_`, and main file `acme-content-features.php`.

3. Select capabilities. One prompt lists the twelve example sets, the CI workflow and the two optional features. Space toggles, Enter confirms. Unchecking an example set removes it.
4. Apply. Init rewrites the tokens, removes the unchecked sets, writes `.wp-scaffold.json` and regenerates the Composer autoloader.
5. Git and hooks. A first run offers to start a new Git repository. The default is No. Yes deletes the existing `.git` and its history, so decline if you want to keep it or are inside another repository. `--yes` skips this step.

Defaults: every example set kept, HMR on, Tailwind off.

For a scripted first run:

```bash
npm run init -- --name="Acme Content" --version=1.0.0 --yes \
  --remove-examples=blocks,shortcodes,cli,cron,settings,admin,roles,cache,transients
```

### Capability keys

| Category | Example sets (keep or remove once) | Optional features (toggle any time) |
| --- | --- | --- |
| Content | `post-types`, `taxonomies` | |
| Editor & Front-end | `blocks`, `shortcodes` | `tailwind` |
| APIs & Automation | `rest`, `cli`, `cron` | |
| Admin | `settings`, `admin`, `roles` | |
| Utilities | `cache`, `transients` | |
| Developer Tooling | `test-measure` (the CI caller workflow) | `hmr` |

What each set contains is listed in [Included features](features.md).

## What changes

| Area | Result |
| --- | --- |
| Identity | The `Project Name`, `project-name`, `Project_Name` and `PROJECT_NAME` tokens are replaced in source, config, tests and docs. The main file is renamed. |
| Version | Written to the main file's header and `package.json`. |
| Removed example sets | The module file (`inc/Modules/<Module>.php`), its folder, its test (`tests/php/<Module>Test.php`), its `Main::CLASSES` line and any coupled region (for example the static block list in `inc/Core/Assets.php` for `blocks`, the unschedule call in `inc/Core/PluginSetup.php` for `cron`). |
| Kept example sets | Stay as they are, without their `// wp:example:<key>` markers. |
| Optional features | `hmr` edits `.env.local`. `tailwind` adds `src/css/tailwind.css`, `postcss.config.js` and dependencies, and sets the Tailwind constant. |
| State | `.wp-scaffold.json` records the identity and feature choices. Don't edit it by hand. |
| Cleanup | This repository's own files are removed: `.gitattributes`, `.github/CODEOWNERS`, the bug and feature issue forms and their `config.yml`, `.github/labels.yml`, `SECURITY.md`, and the release workflow, config and manifest (`.github/workflows/release-starter.yml`, `.github/release-starter/`). A `composer create-project` copy never has them. The Copilot files, the other workflows and the PR template stay. |

Init does not generate a translation template. Run `npm run pot` when preparing translations.

## Review the result

1. `npm run init -- --list` shows the kept sets and feature states.
2. The main plugin file, `composer.json`, `package.json` and `.wp-scaffold.json` show the name, namespace, prefixes and version.
3. In `git diff`, removed sets are gone from `inc/Modules/`, `tests/php/` and `Main::CLASSES`.
4. The plugin activates and the kept examples load.

Run any install command init printed and `composer update --lock` (the package was renamed), then commit.

## Change things later

You can change the identity and optional features again later. Removing examples happens once: init consumes the markers, so a later run can't restore a removed set or remove another. To remove a set later, delete its module, classes, test and `Main::CLASSES` line by hand. To add code, use [Scaffolding](scaffolding.md).

Bare `npm run init` on an initialized project opens manage mode. Other commands:

```bash
npm run init -- --list                   # read-only status
npm run init -- --list --json            # one machine-readable line
npm run init -- --enable=tailwind --yes  # change one feature
npm run init -- --disable=hmr --yes
npm run init -- --features=hmr --yes     # set the exact enabled set
npm run init -- --help                   # options for your installed engine
```

`--features` replaces the whole enabled set; `--enable` and `--disable` change one feature. Don't combine them. For JSON without npm's banner, run `node bin/init.js --list --json`. `--reinit` doesn't restore examples.

### Optional dependencies

- HMR: toggling only changes `ENABLE_HMR` in `.env.local`, which is per developer. See [Live reload](hmr.md).
- Tailwind: turning it on adds dependencies and files; run `npm install` afterwards. See [Tailwind](tailwind.md).

## Troubleshooting

| Symptom | Check and next action |
| --- | --- |
| `Could not load the init engine` | Run `npm install` in the plugin root and check that `node_modules/@rtcamp/wp-tooling` exists. |
| Option rejected | Run `npm run init -- --help`; flags differ between setup and manage mode. |
| `--name`/`--version` ignored | The project is already set up, so init is in manage mode. Change the identity with bare `npm run init`. |
| Interrupted setup | Check the diff and `.wp-scaffold.json`. Restore the pre-init checkout if needed rather than running setup again. |
| Feature enabled but package missing | Run the `npm install` or `composer update` command init printed. |
| An example set is missing | Run `npm run init -- --list`. If it was removed, copy it from a clean checkout of the starter. |

The engine itself is documented in [wp-tooling](https://github.com/rtCamp/wp-tooling/tree/main/node-packages/wp-tooling); `--help` shows the options of the installed version.
