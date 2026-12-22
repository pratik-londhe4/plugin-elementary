# Getting started

This guide creates a plugin named Acme Content from the starter, runs it on a local WordPress site and checks that a source edit reaches the front end. Run commands from the plugin directory unless a step says otherwise.

## Prerequisites

- Git
- Composer 2
- PHP 8.2 or later, for Composer and the PHPCS and PHPStan checks
- Node and npm matching [`.nvmrc`](../.nvmrc) (24.22.1). `@wordpress/env` 12 needs Node 24.
- Docker, running, for the `wp-env` site and the PHP tests

You can use an existing local WordPress install instead of the `wp-env` site, but the PHP tests still run in Docker.

## 1. Get the starter

Composer gives you a copy without this repository's Git history and installs the Composer dependencies:

```bash
composer create-project rtcamp/plugin-elementary acme-content-features
cd acme-content-features
git init
git add .
git commit -m "chore: start from plugin-elementary"
nvm install
nvm use
```

Or clone it:

```bash
git clone https://github.com/rtCamp/plugin-elementary.git acme-content-features
cd acme-content-features
nvm install
nvm use
```

The first commit gives you a baseline to review init's changes against, and the Git repository lets `npm install` set up the hooks.

The folder name becomes the plugin's directory in WordPress, which is what `wp plugin activate` takes. Name it after the main file init will create (`acme-content-features`) so the local copy matches the release zip.

## 2. Install dependencies

```bash
composer install
npm install
```

Everything comes from Packagist and npm; no token is needed. `npm install` also installs two Git hooks: a commit-message check and a pre-commit hook that runs lint-staged. If installation fails, see [initialization troubleshooting](initialization.md#troubleshooting).

## 3. Name the plugin

With a clean working tree, run init:

```bash
git status --short
npm run init
```

Enter Acme Content as the name. For this walkthrough, keep every example set and the default features (HMR on, Tailwind off). [Initialization](initialization.md) explains each prompt.

In Claude Code you can run the skill instead. It can also do step 2 for you:

```text
/init Set up this plugin as "Acme Content". Keep the examples and default features.
```

The Copilot prompts in `.github/prompts/` run the same skill. With other assistants, use the CLI.

Check the result:

| Item | Value |
| --- | --- |
| Main plugin file | `acme-content-features.php` (was `project-name-features.php`) |
| PHP namespace | `Acme_Content\Features` |
| Composer package | `rtcamp/acme-content-features` |
| Text domain | `acme-content-features` |
| Constants | `ACME_CONTENT_FEATURES_*` |
| Recorded state | `.wp-scaffold.json` |

Init renames the Composer package, so run `composer update --lock` to refresh `composer.lock`. Commit before you start on features.

## 4. Start WordPress

```bash
npm run wp-env start
npm run build:dev
```

[`.wp-env.json`](../.wp-env.json) mounts this directory as a plugin and `wp-env` activates it. The PHP tests use a separate site defined in [`.wp-env.tests.json`](../.wp-env.tests.json). Open [the site](http://localhost:8888) and [the admin](http://localhost:8888/wp-admin/) and log in with `admin` / `password`.

Two of the examples are visible in the admin:

- Settings > Acme Content Features is the example settings page.
- Tools > Features Tools is the example admin page.

The WP-CLI example checks the bootstrap and autoloader:

```bash
npm run wp-env run cli -- wp acme-content-features health-check
```

If the plugin lives in an existing WordPress project instead, start that project's environment, activate the plugin there (`wp plugin activate acme-content-features`) and run `npm run build:dev` here.

## 5. Make a visible edit

```bash
npm run start:assets
```

Add `body { outline: 3px solid red; }` to `src/css/main.scss`, wait for the rebuild and refresh the front end. Remove the rule and stop the watcher with Ctrl+C.

[Local development](local-development.md) covers automatic reload, the block dev server, the checks and production builds. Next, look at the [supplied features](features.md), [generate a class](scaffolding.md) or [write one by hand](../DEVELOPMENT.md).
