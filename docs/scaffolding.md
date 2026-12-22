# Add a feature with CLI or AI

`npx wp-tooling add` generates a class and its test stub from the `@rtcamp/wp-tooling` scaffold catalogue. The `/scaffold` skill runs the same command, then writes the tests and the implementation. The engine only writes new files: you add the class to its module's `get_classes()` yourself, or the skill does it after you approve the change.

The example adds three features to Acme Content: a `book` post type, a `genre` taxonomy attached to it, and a REST controller that imports books as drafts.

## Before generating

Finish [initialization](initialization.md). Take your values from `composer.json`; the examples use namespace `Acme_Content\Features`, tests namespace `Acme_Content\Features\Tests` and text domain `acme-content-features`.

| Kind | Class folder | Register it in |
| --- | --- | --- |
| `wp/cpt` | `inc/Modules/PostTypes/` | `inc/Modules/PostTypes.php` |
| `wp/taxonomy` | `inc/Modules/Taxonomies/` | `inc/Modules/Taxonomies.php` |
| `wp/rest` | `inc/Modules/REST/` | `inc/Modules/REST.php` |
| `wp/block-dynamic` | `inc/Modules/Blocks/` + `src/blocks/` | `inc/Modules/Blocks.php` |
| `wp/shortcode` | `inc/Modules/Shortcodes/` | `inc/Modules/Shortcodes.php` |
| `wp/settings-page`, `wp/admin-page` | `inc/Modules/Settings/`, `inc/Modules/Admin/` | Their module |
| `wp/user-role` | `inc/Modules/Roles/` | `inc/Modules/Roles.php` |
| `wp/cron`, `wp/registrable` | `inc/Modules/<Domain>/` | Their module |
| `wp/cli` | `inc/Modules/CLI/` | The list in `CLI::get_commands()` |
| `wp/module` | `inc/Modules/<Domain>.php` | `Main::CLASSES` |

Tests go in `tests/php/`. If init removed a domain's example set, its module is gone too; generate one with `wp/module` first.

## CLI route

List the available scaffolds:

```bash
npx wp-tooling list --json
```

Generate the post type before the taxonomy and controller that use it. Add `--dry-run` to preview a command; without the required inputs it fails with `EMISSINGINPUT` and lists them.

```bash
# Book post type
npx wp-tooling add wp/cpt --non-interactive --json \
  --namespace='Acme_Content\Features\Modules\PostTypes' --base_path=inc/Modules/PostTypes \
  --tests_namespace='Acme_Content\Features\Tests' --tests_path=tests/php \
  --text_domain=acme-content-features --slug=book --singular=Book --plural=Books --class=Book

# Genre taxonomy, attached to book (--object_type)
npx wp-tooling add wp/taxonomy --non-interactive --json \
  --namespace='Acme_Content\Features\Modules\Taxonomies' --base_path=inc/Modules/Taxonomies \
  --tests_namespace='Acme_Content\Features\Tests' --tests_path=tests/php \
  --text_domain=acme-content-features --slug=genre --object_type=book \
  --singular=Genre --plural=Genres --class=Genre

# REST controller that creates books in draft: /wp-json/acme-content-features/v1/book-import
npx wp-tooling add wp/rest --non-interactive --json \
  --namespace='Acme_Content\Features\Modules\REST' --base_path=inc/Modules/REST \
  --tests_namespace='Acme_Content\Features\Tests' --tests_path=tests/php \
  --name=book-import --rest_namespace=acme-content-features
```

For `wp/rest`, `--name` is the route segment and the class name comes from it (`BookImportController`). Pass `--rest_namespace` without the version; the engine adds `v1` from `--rest_version` (default `1`). The generated controller only handles GET, so the import endpoint needs a POST method added by hand.

Each command writes the class and a test stub. The JSON output lists the class under `engine.wrote` and the test under `ai.tests`; `ai.wiring` is a suggested snippet, not an edit. Then:

1. Register each class in its module. For the book post type, in `inc/Modules/PostTypes.php`:

   ```php
   use Acme_Content\Features\Modules\PostTypes\Book;

   protected function get_classes(): array {
   	return [
   		// Keep the existing entries.
   		Book::class,
   	];
   }
   ```

   Do the same for `Genre` in `inc/Modules/Taxonomies.php` and `BookImportController` in `inc/Modules/REST.php`. The snippet for `wp/rest` names `inc/Modules/Rest.php`; the file is `REST.php`.
2. Add failing assertions to the generated tests (for example `post_type_exists( 'book' )`, `taxonomy_exists( 'genre' )`, the route's permission check and draft status) and run them: `npm run test:php -- --filter BookTest`.
3. Implement the logic, rerun the test, then run `composer format`, `composer lint` and `composer phpstan`.

## AI route

In Claude Code, describe the features:

```text
/scaffold Add a book post type, a genre taxonomy attached to it, and a REST
endpoint under acme-content-features/v1 that creates books in draft for a
publisher import feed. Only administrators may call it.
```

The skill confirms the conventions and a test checklist with you, shows the wiring change before applying it, writes failing tests, implements the features and runs PHPCBF, PHPCS, PHPStan and the tests. It asks before installing or building anything. Review the diff and the test results.

`/init` with a feature brief does the same during setup: it keeps the capability sets the brief needs, empties their examples and passes each feature to `/scaffold`.

Generated code is held to the same checks as hand-written code ([`phpcs.xml.dist`](../phpcs.xml.dist), [`phpstan.neon.dist`](../phpstan.neon.dist), [`eslint.config.mjs`](../eslint.config.mjs), [`.stylelintrc.json`](../.stylelintrc.json)); [AGENTS.md](../AGENTS.md) lists the conventions.

## Verify and continue

With the site running, check that `wp post-type list` includes `book`, the Book editor shows a Genre panel, and the route rejects a non-administrator and creates a draft for an administrator.

Each scaffold's inputs and defaults are in its `scaffold.json` in the [scaffold catalogue](https://github.com/rtCamp/wp-tooling/tree/main/node-packages/wp-tooling/scaffolds), and the [engine reference](https://github.com/rtCamp/wp-tooling/blob/main/node-packages/wp-tooling/docs/ai-orchestration.md#2-the-engine-surface) covers the options. The methods a generated class can override are in the framework's [abstracts reference](https://github.com/rtCamp/wp-primitives/blob/v2.1.0/docs/abstracts.md). For blocks, see [Blocks and assets](blocks-and-assets.md).

## Troubleshooting

| Symptom | Check and next action |
| --- | --- |
| Files appear under `includes/` or in the wrong namespace | Pass `--namespace`, `--base_path` and the test flags shown above, and check the `--dry-run` output first. |
| `EMISSINGINPUT` | Add the inputs listed in `missingDetails` and run it again. |
| Class exists but nothing happens | It isn't in its module's `get_classes()`, or the module isn't in `Main::CLASSES`. |
| Feature runs twice | It is listed twice, for example in its module and in `Main::CLASSES`. Keep one. |
| Fatal error after adding a REST method | `WP_REST_Controller` overrides must keep core's untyped signatures. Remove the parameter and return types and put them in the docblock. |
| Generated block has no assets | Run `npm run build:dev` and confirm `assets/build/blocks/<block>/` exists. |
