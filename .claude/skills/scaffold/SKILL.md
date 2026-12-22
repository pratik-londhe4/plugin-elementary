---
name: scaffold
description: Add a post type, taxonomy, block, REST controller, shortcode, cron job, CLI command, admin or settings page, user role, service or CI workflow with `npx wp-tooling add`, then write the tests and implement until they pass.
---

# scaffold

Generate the class and its test stub with `@rtcamp/wp-tooling`, wire it into its module, then work test-first until it passes the gates. Don't hand-write something the engine can generate.

## 1. Pick the scaffold

`npx wp-tooling list --json` lists `{ id, category, slug, origin }`. Pick one `category/slug`; if more than one fits, ask. Entries with `origin: "remote"` fetch their manifest on first use and can fail with `EFETCHFAIL`.

## 2. Layout

One module per kind, never one folder per feature. A feature with a post type, a taxonomy and an endpoint touches three modules. `<Root>` is the `autoload.psr-4` namespace in `composer.json` (`Project_Name\Features` before init).

| Scaffold | Class directory | Module file |
|---|---|---|
| `wp/cpt` | `inc/Modules/PostTypes/` | `inc/Modules/PostTypes.php` |
| `wp/taxonomy` | `inc/Modules/Taxonomies/` | `inc/Modules/Taxonomies.php` |
| `wp/rest` | `inc/Modules/REST/` | `inc/Modules/REST.php` |
| `wp/block-dynamic` | `inc/Modules/Blocks/` and `src/blocks/<slug>/` | `inc/Modules/Blocks.php` |
| `wp/shortcode`, `wp/cron`, `wp/cli`, `wp/admin-page`, `wp/settings-page`, `wp/user-role` | `inc/Modules/<Kind>/` | `inc/Modules/<Kind>.php` |

The namespace follows the directory: `<Root>\Modules\<Kind>`. Tests go in `tests/php/` under `<Root>\Tests`. Read one existing class of the same kind before generating, and copy its shape.

## 3. Agree the tests first

Before generating anything, write a checklist of test cases from the brief: the main behaviour, empty and invalid input, missing capability, and the kind's integration point (`post_type_exists()`, the route in `rest_get_server()->get_routes()`, `wp_next_scheduled()`, the block's render output). Show it to the developer and settle it.

## 4. Generate

The engine's defaults (`Inc\...`, `includes/...`) don't match this repository, so always pass the layout:

```bash
npx wp-tooling add wp/cpt --non-interactive --json \
  --namespace='<Root>\Modules\PostTypes' --base_path=inc/Modules/PostTypes \
  --tests_namespace='<Root>\Tests' --tests_path=tests/php \
  --text_domain=<text-domain> --slug=testimonial --singular=Testimonial --plural=Testimonials
```

Inputs differ per scaffold and `--help` doesn't list them. A `--dry-run` without them fails with `EMISSINGINPUT` and lists what is missing in `missingDetails`. Generate a post type before a taxonomy or endpoint that uses it.

The JSON result has `engine` (files written), `developer` (installs and secrets to hand over), `ai.wiring` and `ai.tests`. Print `developer.install.*` and `developer.secrets` for the developer; don't run installs and never read or write secret values. The `rtcamp/wp-primitives` requirement it always lists is already installed.

## 5. Wire it

`ai.wiring` gives a snippet that adds the class to its module. The modules here have no `// scaffold:<kind>:classes` anchor, so add the `::class` entry and its `use` line after the last entry in `get_classes()`. For `wp/rest` the engine names `inc/Modules/Rest.php`; the file is `inc/Modules/REST.php`. Show the change and get a yes before applying it, and don't add the line twice.

## 6. Test, implement, check

1. Replace the generated test stub with the checklist from step 3 and remove every `markTestIncomplete`.
2. Run `npm run test:php` (starts the wp-env test site, needs Docker). The new tests should fail.
3. Implement one test at a time until all pass. Never weaken an assertion to get there.
4. Run the gates on the files you wrote: `composer format`, `composer lint`, `composer phpstan`, and `npm run lint:js` and `npm run test:js` if you touched JS. Fix findings instead of adding ignores.

For a block, ask the developer to run `npm run build` before testing in the editor.

What the generated code still needs:

- Generated classes are not `final`. Make them `final` unless something extends them, and then switch `static::` to `self::`.
- The REST controller only handles GET. Add the methods the brief needs. `WP_REST_Controller` overrides take untyped parameters, so put the types in the docblock.

If the same test fails three times in a row, or the code doesn't do what you expect after rereading it, stop and tell the developer what you tried and what options you see.

## 7. Report

List the files written, the wiring applied, test results and gate results, plus what the developer still has to do (installs, `npm run build`, secrets, branch protection for CI workflows).

## Don't

- Run `composer require`, `npm install` or `npm run build` without consent.
- Change `composer.json`, `package.json` or lockfiles beyond what the engine wrote.
- Commit, push, open a PR or change repository settings.

Engine docs: `node_modules/@rtcamp/wp-tooling/docs/ai-orchestration.md` (result format and error codes) and `docs/examples.md`.
