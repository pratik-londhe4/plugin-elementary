# Maintainer guidance

For people maintaining Plugin Elementary. To build a client plugin, start with [Getting Started](../getting-started.md).

The [maintenance guide](maintenance.md) covers:

- What this repository owns and what belongs in `wp-primitives`, `wp-tooling` and `wp-shared-workflows`.
- How `npm run init` reads this repository (`bin/scaffold.config.js`, the `wp:example` markers) and how to add an example set or optional feature.
- Release validation and releases.
- Dependency updates and working against a local checkout of a dependency.
- Keeping `AGENTS.md`, the skills and the prompts in step.
- Building and publishing these docs.
- Known gaps.

All dependencies install from Packagist and npm. Local overrides are only for [dependency development](maintenance.md#local-dependency-development). Validation results should name the starter commit and the dependency revisions.
