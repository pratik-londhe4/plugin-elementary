---
name: setup
description: Add tooling this plugin doesn't ship yet (a CI workflow, a lint config, pa11y, performance checks, utilities) with `npx wp-tooling add`. For renaming the starter use init; for post types, blocks, endpoints and other classes use scaffold.
---

# setup

The starter already has EditorConfig, PSR-4 autoloading, PHPCS, PHPStan, ESLint (`eslint.config.mjs`), Stylelint, PHPUnit and Jest configured. This skill adds the `setup/*`, `lint/*`, `ci/*`, `utility/*` and `wp-api/*` scaffolds it doesn't have.

1. Run `npx wp-tooling list --json` and match the request to scaffold ids. If nothing matches, say so; don't write the files by hand.
2. Check the target files first. If the config or workflow already exists, report it and skip that scaffold.
3. Show the plan (scaffold id, files it writes, inputs) and wait for a yes.
4. Run each one with `npx wp-tooling add <id> --non-interactive --json`. Use `--dry-run` first to see the required inputs.
5. From each JSON result:
   - Show any `ai.wiring` change (for example a `composer.json` or `package.json` edit) and apply it only after a yes.
   - Collect `developer.install.*` into one list of commands for the developer to run.
   - Turn `developer.secrets` into a `gh secret set` checklist without reading or writing the values.
6. Run `composer lint`, `composer phpstan` and `npm run lint` and report the results with the files written.

Don't run installs, commit, push or change repository settings.
