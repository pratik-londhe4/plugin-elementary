# Maintain the starter

For changes to the starter itself. Test init in a throwaway clone outside this checkout, so its output can't leak into this repository, and never run init on the starter.

## What this repository owns

Fix a problem in the repository that owns it: framework bugs in `wp-primitives`, engine bugs in `wp-tooling`, CI job bugs in `wp-shared-workflows`. The same goes for their documentation; don't copy it here.

| Concern | Owner | In this repo |
| --- | --- | --- |
| Registration system, `Abstract*` classes, loaders, utilities | [`rtcamp/wp-primitives`](https://github.com/rtCamp/wp-primitives) | Consumed through `vendor/`. `inc/Core/*` are thin subclasses. |
| PHP review rules (`primitives-php.instructions.md`) | `wp-primitives` | Copied into `.github/instructions/` by `npm run sync-ai`. Never edit the copy. |
| `AGENTS.md`, `.github/copilot-instructions.md`, skills and prompts | This repo | Edit here. |
| Init engine, scaffold catalogue, release scripts, Git hooks | [`@rtcamp/wp-tooling`](https://github.com/rtCamp/wp-tooling) | `bin/init.js` wraps the engine; `bin/scaffold.config.js` configures it. |
| PHPCS / PHPStan / ESLint / Stylelint rules | `rtcamp/wp-phpcs`, `rtcamp/wp-phpstan`, `@rtcamp/eslint-config`, `@rtcamp/stylelint-config` (all from wp-tooling) | `phpcs.xml.dist`, `phpstan.neon.dist`, `eslint.config.mjs`, `.stylelintrc.json` extend them. |
| CI jobs | [`rtCamp/wp-shared-workflows`](https://github.com/rtCamp/wp-shared-workflows) | `.github/workflows/test-measure.yml` is a thin caller pinned to a ref. |
| Documentation site builder | [`rtCamp/action-docusaurus-build`](https://github.com/rtCamp/action-docusaurus-build) | `.github/workflows/documentation.yml` calls it. |
| Examples, modules, asset pipeline, tests, docs | This repo | Everything else. |

## How init reads this repository

[`bin/scaffold.config.js`](../../bin/scaffold.config.js) tells the init engine about this repository:

- `source`: the placeholder identity (`Project Name`, `Project_Name\Features`, `rtcamp/plugin-elementary`) that the engine replaces. It never rewrites files under `bin/`, so placeholders there are safe.
- `versionFiles`: where the version is written (main file header, `package.json`).
- `examples.groups`: one `capability( key, label, category, { module, strip, remove, tests } )` per example set, plus a `workflow()` entry for the CI caller.
- `features`: the optional features (`tailwind` and `hmr`).

### Markers

A removable region is wrapped in a marker pair in each file in that capability's `strip` array (`inc/Main.php` always):

```php
// wp:example:cron
Modules\Cron::class,
// wp:example:cron:end
```

Removing a set deletes the region; keeping it deletes only the marker lines. The marked files are `inc/Main.php` (every set), `inc/Core/Assets.php` (`blocks`: the `STATIC_BLOCKS` entries) and `inc/Core/PluginSetup.php` (`cron`: the `use` import and the unschedule call). CI workflows use `wp:ci:<key>`.

- Keep marker pairs balanced and on their own lines. A broken pair breaks removal for every project.
- List everything a capability owns: module file, class folder, test file and every coupled region. Anything left behind references deleted classes.
- The first run consumes the markers, so removal happens once.

### Add an example set

1. Add the module (`inc/Modules/<Module>.php`, extending `AbstractModule`) and its example class(es) in `inc/Modules/<Module>/`.
2. Add `tests/php/<Module>Test.php`.
3. Add the module to `Main::CLASSES` inside a `// wp:example:<key>` pair, and wrap any other coupled code in the same pair.
4. Add `capability( '<key>', '<Label>', '<Category>', { module: '<Module>', strip: [ ... ] } )` to `examples.groups`.
5. Update [features.md](../features.md#supplied-examples), [initialization.md](../initialization.md#capability-keys) and the README summary.
6. Check removing and keeping it in a throwaway clone ([release validation](#release-validation)).

### Add an optional feature

Declare it in `features`, inline or as a module in `bin/features/` if it is large. Use `apply.files` for files copied from `bin/features/`, `apply.devDependencies` and `apply.scripts` for manifest changes, and paired `onEnable` / `onDisable` hooks plus `detect` for anything else. Disabling must undo exactly what enabling did. Document it in [features.md](../features.md#optional-development-features) and [initialization.md](../initialization.md#optional-dependencies).

## Release validation

Record `git rev-parse HEAD`, Node and PHP versions, the framework revision in `composer.lock`, and the tooling revision in `package-lock.json`.

1. Follow [Getting Started](../getting-started.md) in a fresh clone with a fresh install from the declared sources, not a local engine.
2. Run interactive init and a separate non-interactive setup. Check identity, kept sets, `.wp-scaffold.json`, and the Git decision.
3. Remove each example set in a fresh clone. Check the deleted files and the remaining registration, then run `composer dump-autoload` and `php -l` on the touched files before loading WordPress.
4. Turn each optional feature on and off. Run `npm install` before checking the Tailwind output.
5. Start WordPress, activate the plugin, build, and check a source edit on the front end and in the editor.
6. Follow the [scaffolding example](../scaffolding.md) and the [manual examples](../../DEVELOPMENT.md), and check paths, registration, behaviour and the focused tests.
7. Run the [checks](#checks) and build the documentation (see [Documentation publishing](#documentation-publishing)).

If you can't run a step, report what was missing. Don't call an untested path verified.

### Checks

Run the commands in [Local development](../local-development.md#check-a-change). Report failures that already existed separately from regressions.

### Record validation results

Put the results in the pull request or release notes: date, starter commit (and uncommitted changes), dependency revisions, Node and PHP versions, environment and local overrides. Give one row per route, init mode, removal or feature selection, example, build and check, with the command, expected and actual result, and pass, fail or blocked.

## Releasing the starter

Starter releases are cut by [release-please](https://github.com/googleapis/release-please) (`.github/workflows/release-starter.yml`), from the config and manifest in `.github/release-starter/`. Init cleanup removes the workflow and that folder, so projects made from the starter don't inherit them; projects release by hand with `npm run release:bump`, `npm run release:changelog` and `npm run release:zip`.

1. Pull requests are squash-merged, so each PR title becomes one Conventional Commit on `main`. release-please reads those subjects and keeps a release pull request open that bumps the version in `package.json`, `package-lock.json` and the plugin header in `project-name-features.php` (between the `x-release-please-start-version` and `x-release-please-end` lines), and writes the next `CHANGELOG.md` section.
2. The title's type sets the version: `fix:` is a patch, `feat:` a minor, and `feat!:` (or a `BREAKING CHANGE:` footer) a major. A change to what init generates, a renamed script or file that projects rely on, or a raised minimum version is a `feat!:`. `docs:`, `test:`, `ci:`, `chore:` and `refactor:` don't release. Dependabot titles use `build` (`.github/dependabot.yml`), which is listed under Changed and does release, because `composer create-project` installs the latest tag. Merging a pull request only updates the release pull request; merge that one when you want to release.
3. When you want to release, run the [release validation](#release-validation) against the release pull request's branch, reword its entries if a title reads badly, then squash-merge it. release-please tags `vX.Y.Z` and publishes the GitHub release with that section as the notes.

The release pull request is opened with `GITHUB_TOKEN`, so GitHub starts no workflow runs on it, and the PR title check is not a required status check for that reason. A GitHub App token in the workflow would give the release pull request its own runs. Never push a `v*` tag or edit `.github/release-starter/manifest.json` by hand.

`PROJECT_NAME_FEATURES_VERSION` stays at `1.0.0` on purpose. Init rewrites the header and `package.json` to a new project's version but not the constant, so a starter release that moved it would give every new project a constant that disagrees with its header.

## Dependency updates

| Dependency | Where it is declared | When bumping |
| --- | --- | --- |
| `rtcamp/wp-primitives` | `composer.json` (`^2.1.0`), `composer.lock` | Run `composer update rtcamp/wp-primitives -W`, then `npm run sync-ai` and commit the refreshed `.github/instructions/primitives-php.instructions.md`. Move the pinned docs links (`grep -rnE "wp-primitives/(blob|tree)/v" AGENTS.md README.md DEVELOPMENT.md docs`) to the new tag, and check the framework's changelog for changes the examples or docs must follow. |
| `@rtcamp/wp-tooling`, lint configs | `package.json` (`^` ranges on the npm registry), `package-lock.json` | Run `npm update @rtcamp/wp-tooling` (and the configs) to move the lock, then re-run init and scaffold validation. |
| `webpack-dev-server` | `package.json` (`devDependencies`, and an `overrides` entry pointing at it) | It was pinned to 6.0.0 because 6.1.0's client compared the combined hash of the two `--experimental-modules` compilers with the page's hash, and the block editor reloaded in a loop under `npm start`. Dependabot has since moved it to 6.4.1. After any bump, check that an edit to a block's `edit.js` hot-applies without a reload. The `overrides` entry is needed too: alone it would nest the version under `@wordpress/scripts`, where `webpack-cli` can't find it. |
| Coding standards | `composer.json` (`rtcamp/wp-phpcs`, `rtcamp/wp-phpstan`) | `composer update rtcamp/wp-phpcs rtcamp/wp-phpstan`; fix or baseline new findings in a separate commit. |
| Shared CI | `.github/workflows/test-measure.yml` (`@v1`) | `@v1` moves to compatible v1.x releases on its own. For a new major version, move the ref and check the input names against the new `wp-ci.yml`. |
| `@wordpress/theme` | `package.json` (`4.0.0`, dev dependency) | Only there as the peer `@wordpress/stylelint-config` needs (`^3.0.0 \|\| ^4.0.0`). `legacy-peer-deps` in `.npmrc` skips peers, so without it Stylelint loads the hoisted 2.3.0 and crashes reading its design tokens. Bump it with `@wordpress/stylelint-config`, inside that package's peer range, and run `npm run lint:css`. |
| Docs builder | `.github/workflows/documentation.yml` (pinned SHA) | See [Documentation publishing](#documentation-publishing). |

Also keep the plugin header's `Tested up to` in step with the newest WordPress version in the CI matrix.

## Local dependency development

To test an unreleased change to a shared package, use a throwaway clone of the starter and a separate checkout of the package. Install the clone normally first.

```bash
git clone https://github.com/rtCamp/wp-tooling.git '/absolute/path/to/wp-tooling'
git clone https://github.com/rtCamp/wp-primitives.git '/absolute/path/to/wp-primitives'
```

Record the revision under test. The tooling override needs the monorepo's `node-packages/` layout, not the published package. The [wp-tooling](https://github.com/rtCamp/wp-tooling/blob/main/CONTRIBUTING.md#development-setup) and [wp-primitives](https://github.com/rtCamp/wp-primitives/blob/v2.1.0/CONTRIBUTING.md#development-setup) contributing guides cover their own setup.

In the throwaway clone, point only the declarations you need at the checkout:

```bash
npm pkg set 'devDependencies.@rtcamp/wp-tooling=file:/absolute/path/to/wp-tooling/node-packages/wp-tooling'
npm install --install-links     # copies the package so its peer dependencies resolve
```

For framework work, replace the framework entry in `composer.json`'s `repositories` with a `path` repository (`"url": "/absolute/path/to/wp-primitives", "options": { "symlink": false }`) and run `composer update rtcamp/wp-primitives -W`. The checkout's version must satisfy `^2.1.0`. Use the same pattern for `wp-tooling/composer-packages/phpcs` and `phpstan`; `symlink: false` is required for PHPStan to resolve its baseline.

Afterwards, restore the dependency lines and regenerate the lockfile. Never commit absolute paths or `file:` / `path` overrides, and check a clean install from the declared sources.

## Keeping AI tooling in step

- [`AGENTS.md`](../../AGENTS.md) holds the conventions. `CLAUDE.md` only imports it, and `.github/copilot-instructions.md` adds the code review rules.
- The workflows live once, in `.claude/skills/<name>/SKILL.md`. The Copilot prompts in `.github/prompts/` link to them, so only the skill needs editing.
- When a command, path or PHPCS rule changes, update `AGENTS.md` in the same pull request.

## Documentation publishing

[`.github/workflows/documentation.yml`](../../.github/workflows/documentation.yml) renders `docs/` with the shared [Docusaurus action](https://github.com/rtCamp/action-docusaurus-build). `README.md`, `DEVELOPMENT.md` and `CONTRIBUTING.md` stay on GitHub and the site links to them. Don't add Docusaurus dependencies or generated site files here.

- The workflow's `sidebar` input sets the navigation order; pages need no front matter. `docs/internal/` is linked from Contributing and isn't in the sidebar.
- Pull requests against `main` build only. Pushes and manual runs on that branch also deploy to GitHub Pages. Set Settings > Pages > Source to GitHub Actions and allow the branch in the `github-pages` environment; no token is needed.
- Keep the action pinned to a reviewed SHA and build the site with a new SHA before moving it. If the branch changes, change its name and the triggers together.

To build locally, clone the builder and run its CLI:

```bash
node /path/to/action-docusaurus-build/cli.mjs build \
  --source /path/to/plugin-elementary \
  --repository rtCamp/plugin-elementary \
  --out-dir /tmp/plugin-elementary-docs
```

The build fails on broken internal links and links to missing repository files. It doesn't fully check external links, anchors or the root Markdown pages. Update incoming links when a page moves.

## Known gaps

Fix these in their own pull requests, with a reproduction and revision.

- Scaffold wiring targets: `wp/rest` and `wp/cli` suggest `inc/Modules/Rest.php` and `inc/Modules/Cli.php`, but the modules here are `REST.php` and `CLI.php`, which are different files on case-sensitive filesystems. Fix it in wp-tooling.
- Block scaffolder: `npm run create:block` writes meta blocks to `src/blocks/meta-blocks/`, which `Assets::STATIC_BLOCKS` cannot register.
- Dangling references: `PluginSetup::deactivate()` mentions a root `uninstall.php` and `Util::get_data()` reads `inc/data/`; neither ships.
- Stale wording: `bin/init.js` still suggests the pilot `npm install --install-links`.
- Docs workflow: `documentation.yml` ships into client projects. Its jobs only run in `rtCamp/plugin-elementary`, so it does nothing there, but init cleanup could remove it.
- Multisite tests: `composer test-multisite` has no `wp-env` wrapper.
