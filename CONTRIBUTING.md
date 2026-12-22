# Contributing to Plugin Elementary

This guide is for changes to the starter itself. Every plugin created from it inherits them, so keep changes general, tested and documented. To build a client plugin, start with [Getting Started](docs/getting-started.md).

## Before you start

- Open or find an [issue](https://github.com/rtCamp/plugin-elementary/issues) for the change.
- Framework behaviour belongs in [`wp-primitives`](https://github.com/rtCamp/wp-primitives), the init and scaffold engine in [`wp-tooling`](https://github.com/rtCamp/wp-tooling), and CI jobs in [`wp-shared-workflows`](https://github.com/rtCamp/wp-shared-workflows). See [what this repository owns](docs/internal/maintenance.md#what-this-repository-owns).
- Branch from `main` and open the pull request against it.

## Setup

Follow steps 1 and 2 of [Getting Started](docs/getting-started.md), but don't run `npm run init` in your working copy: the starter has to keep its `Project Name` placeholders. Test init in a separate throwaway clone. [Local development](docs/local-development.md) covers the environment, watchers and checks, and the [maintainer guidance](docs/internal/README.md) covers init markers, example sets, dependencies and release validation.

## Before you open a pull request

These must pass:

```bash
npm run test:php
composer lint
composer phpstan
npm run test:js
npm run lint:js
npm run lint:css
```

- If you changed an example, a module, `Main::CLASSES` or `bin/scaffold.config.js`, run init in a throwaway clone ([release validation](docs/internal/maintenance.md#release-validation)).
- If you changed something a developer sees, update the guide that describes it. Don't edit `CHANGELOG.md`; release-please writes it.
- If you changed a command, a path or a convention, update `AGENTS.md` and the skill that uses it.

Pull requests are squash-merged, so the PR title becomes the commit on `main` and the changelog entry. It must follow [Conventional Commits](https://www.conventionalcommits.org/); `pr-title.yml` checks it, and the commit-message hook checks your commits.

## License

By contributing, you agree that your contributions are licensed under the project's [GPL-2.0-or-later](LICENSE.md) license.
