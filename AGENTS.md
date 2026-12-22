# AGENTS.md

Starter for an rtCamp WordPress features plugin, built on [`rtcamp/wp-primitives`](https://github.com/rtCamp/wp-primitives). `Project Name`, `project-name` and `Project_Name` are placeholders that `npm run init` renames in a new project. Leave them alone in this repository.

## Commands

- `composer lint` (PHPCS), `composer format` (PHPCBF), `composer phpstan`
- `npm run test:php` (PHPUnit in the wp-env test site, needs Docker), `npm run test:js`, `npm test` for both
- `npm run lint` (CSS, JS, PHP, package.json), `npm run build:dev`, `npm run build:prod`
- `npm run init`: names the plugin and removes unwanted example sets. It rewrites files in place, so run it on a clean tree.
- `npx wp-tooling add <category>/<slug>`: generates a class and its test. `npx wp-tooling list --json` lists what it can generate.

## Layout

- `project-name-features.php` loads `inc/Autoloader.php` and boots `Main`.
- `inc/Main.php`: `Main::CLASSES` lists the core services and one module per domain.
- `inc/Modules/<Domain>.php` extends `AbstractModule`; its `get_classes()` lists the classes in `inc/Modules/<Domain>/`. `CLI` is the exception: it only loads under WP-CLI and lists its commands in `CLI::get_commands()`.
- `inc/Core/`: services that are always loaded. `inc/Helpers/Util.php`: static helpers, including accessors for the logger, encryption and templates.
- `src/` builds into `assets/build/` (generated, gitignored). `templates/` holds templates a theme can override.
- `tests/php/`: one `<Name>Test.php` per module or core class, extending `Tests\TestCase`.

PSR-4: `Project_Name\Features\` is `inc/`, `Project_Name\Features\Tests\` is `tests/php/`.

## Conventions

- A class runs only if `Main::CLASSES` reaches it. Add a new class to its module's `get_classes()`, and a new module to `Main::CLASSES`.
- Extend the framework abstract for the job (`AbstractPostType`, `AbstractTaxonomy`, `AbstractBlock`, `AbstractShortcode`, `AbstractRESTController`, `AbstractSettingsPage`, `AbstractAdminPage`, `AbstractUserRole`) instead of calling `register_post_type()` and the like yourself. Anything else that adds hooks implements `Registrable`.
- `Singleton` is for `Main` only. Add `Shareable` only when another class fetches the instance with `get_shared()`.
- Ship a PHPUnit test with every new or changed class.
- Check `current_user_can()` before writes and give every REST route a real `permission_callback`. PHPCS checks escaping, nonces and prepared SQL, but not these.
- `Example*` classes are demos that init can remove. Keep the `// wp:example:<key>` marker pairs in `inc/Main.php`, `inc/Core/Assets.php` and `inc/Core/PluginSetup.php` intact; init reads them.
- Files that can be requested directly (the main plugin file, `templates/`, a block's `render.php`) start with an `ABSPATH` guard. Class files don't need one.
- Don't edit `vendor/` or `assets/build/`.

PHPCS (the `rtCampWP` ruleset) decides style and `composer format` fixes most findings. Two rules generated code often gets wrong:

- Use `self::` in a `final` class. Use `static::` only where a subclass can override the member. The synced `.github/instructions/primitives-php.instructions.md` still says `static::`; follow PHPCS.
- Reference exception and error classes fully qualified, with no `use` import: `\RuntimeException`, `\WP_Error`. Other global classes such as `WP_Post` can be imported, but an import used only in a docblock fails as unused.

## More

- [DEVELOPMENT.md](DEVELOPMENT.md) covers adding classes by hand; [docs/](docs/index.md) covers setup, init, scaffolding and assets.
- Framework API: the source in `vendor/rtcamp/wp-primitives/inc/` and the [wp-primitives docs](https://github.com/rtCamp/wp-primitives/tree/v2.1.0/docs).
- `.claude/skills/` holds the `init`, `scaffold` and `setup` workflows. The Copilot prompts in `.github/prompts/` load the same files.
- Ask before running `npm run init`, installing packages, or running git commands that change history or a remote.
