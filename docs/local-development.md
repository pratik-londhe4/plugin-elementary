# Local development

Running WordPress, editing source, checking a change and building a release zip for an initialized plugin. Commands run from the plugin directory; the examples assume the folder is `acme-content-features`.

## Start and stop WordPress

```bash
npm run wp-env start
```

`wp-env` mounts this directory as a plugin and activates it.

| Site | URL | Used for |
| --- | --- | --- |
| Development | `http://localhost:8888` (`admin` / `password`) | Manual testing |
| Tests | `http://localhost:8889` | The PHPUnit suite, in its own environment ([`.wp-env.tests.json`](../.wp-env.tests.json)); `npm run test:php` starts it |

Each has its own database. `wp plugin activate` takes the folder name, not the plugin name. Stop them with `npm run wp-env stop` and `npm run wp-env -- stop --config=.wp-env.tests.json`.

If the ports are taken, set `WP_ENV_PORT`: `WP_ENV_PORT=8890 npm run wp-env start`, or `WP_ENV_PORT=8891 npm run test:php` for the test site.

With an existing WordPress install (LocalWP, Lando, a site repository), start and activate it the usual way, set `WP_HOST` in `.env.local` for live reload, and run the commands below from this directory.

## Edit source and see the result

| Edit | Output / purpose |
| --- | --- |
| `inc/` | PHP behaviour. Loads on the next request. |
| `templates/` | PHP templates a theme can override. Loads on the next request. |
| `src/css/**/*.scss` | `assets/build/css/`, one stylesheet per file. Names starting with `_` are partials. |
| `src/js/**/*.js` | `assets/build/js/`, one script per file. |
| `src/js/modules/` | ES modules (Interactivity API) under `assets/build/js/modules/`. |
| `src/blocks/<block>/` | Block builds under `assets/build/blocks/<block>/`. |

`assets/build/` is generated; don't edit it. [Blocks and assets](blocks-and-assets.md) explains how each output is registered and enqueued.

| Command | What it runs |
| --- | --- |
| `npm start` | Both watchers below, in parallel. |
| `npm run start:assets` | Watches `src/css` and `src/js`; BrowserSync live reload on port 3003 when HMR is on. |
| `npm run start:blocks` | Block dev server with Fast Refresh for block editor components. |
| `npm run build:dev` | One-off development build of assets and blocks. |

### Automatic reload

Copy `.env.local.example` to `.env.local` (gitignored) and set `WP_HOST` to your site's hostname. For `wp-env`, use `WP_HOST=localhost` and `BLOCKS_DEV_SERVER_PORT=8886`. HMR is on by default and needs `WP_ENVIRONMENT_TYPE` to be `local` (the `wp-env` default). Block Fast Refresh also needs `SCRIPT_DEBUG`. See [Live reload and block HMR](hmr.md) for HTTPS, custom ports and turning it off.

## Check a change

Run the focused test first, then everything before opening a pull request.

```bash
# PHP tests in the wp-env test site. pretest:php starts it and runs composer install there if needed.
npm run test:php -- --filter ShortcodesTest   # one test class
npm run test:php                              # the whole suite

# PHP style and static analysis, on the host (PHP 8.2+).
composer lint          # PHPCS (rtCampWP ruleset)
composer format        # PHPCBF, fixes what it can
composer phpstan       # PHPStan level 5

# JavaScript, CSS and package.json.
npm run test:js
npm run lint:js
npm run lint:css
npm run lint:package-json
```

`npm test` runs `test:js` and `test:php`, and `npm run lint` runs the four lint scripts. `composer test` needs a WordPress test library on the host, which this setup doesn't provide.

For coverage, start the test site with Xdebug, then run the coverage script. The HTML report goes to `coverage/`.

```bash
npm run wp-env start -- --config=.wp-env.tests.json --xdebug=coverage
npm run test:php:coverage
```

CI runs the same checks through [`.github/workflows/test-measure.yml`](../.github/workflows/test-measure.yml): lint, JS tests, the PHP and WordPress test matrix (set `php-versions` and `wp-versions` there) and the build, each only when matching files changed. The jobs are in [wp-shared-workflows](https://github.com/rtCamp/wp-shared-workflows).

The Git hooks from `npm install` check that commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) and run lint-staged before each commit.

## Build for delivery

`vendor/` and `assets/build/` are gitignored, so build them before packaging:

```bash
composer install --no-dev --optimize-autoloader
npm run build:prod
npm run release:zip        # writes dist/acme-content-features-<version>.zip
```

If your host deploys from a build step or a site repository, run the first two commands there instead.

### What goes in the zip

`release:zip` packs the working tree as it is on disk and ignores `.gitignore`, which is how the built `vendor/` and `assets/build/` get in. [`.distignore`](../.distignore) lists what to leave out: dotfiles (including `.env.local`), sources other than `src/components/`, `docs/`, `tests/`, `bin/`, build and lint configs, the lock files and the Markdown guides. It replaces the built-in default list and doesn't support `!` negation, so add any new development file to it. Check the result with `unzip -l dist/*.zip`.

### Release scripts

| Command | Purpose |
| --- | --- |
| `npm run release:bump` | Bump the version in the plugin header and `package.json`. |
| `npm run release:changelog` | Generate `CHANGELOG.md` entries from Conventional Commits. |
| `npm run pot` | Regenerate `languages/<text-domain>.pot` (runs WP-CLI's `i18n make-pot` through Composer). |

Run each with `-- --help` to see its options.

## Troubleshooting

| Symptom | Check and next action |
| --- | --- |
| `wp-env start` reports a port in use | Another site or the block dev server holds 8888/8889. Stop it or set `WP_ENV_PORT` for the environment you start. |
| `localhost:8888` shows a webpack 404 page | `BLOCKS_DEV_SERVER_PORT` in `.env.local` is 8888, the `wp-env` port. Set it back to 8886 and restart `npm start`. |
| `npm start` fails with `EADDRINUSE` | Another dev server holds the block dev server's port. Stop it or set `BLOCKS_DEV_SERVER_PORT` in `.env.local`. |
| `npm run test:php` can't start the test site | Check that Docker is running. |
| Admin notice: "The Composer autoloader was not found" | Run `composer install`. Until then the plugin loads nothing else. |
| Plugin inactive after init renamed the main file | Reactivate it: `npm run wp-env run cli -- wp plugin activate acme-content-features`. |
| A script, style or block is missing | Run `npm run build:dev` and check that the file exists under `assets/build/`. |
| No live reload | Check `ENABLE_HMR`, `WP_HOST` and `WP_ENVIRONMENT_TYPE`; see [hmr.md](hmr.md). |
| PHPCS reports on the wrong PHP version | Run `composer lint` with PHP 8.2+ on the host. |
