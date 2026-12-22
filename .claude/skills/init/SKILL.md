---
name: init
description: Turn a fresh clone of this starter into a named plugin with `npm run init`, or change its name and optional features later. Asks for every input first and confirms before installing or rewriting files.
---

# init

`npm run init` (the `@rtcamp/wp-tooling` init engine, through `bin/init.js`) does the work. This skill collects its inputs, confirms them and runs it. Don't re-implement what the engine does.

## Steps

1. Mode. No `.wp-scaffold.json` means a fresh clone (setup). If it exists the project is already set up (manage), and `npm run init -- --list` shows its state.
2. Dependencies. With consent, run `npm install` and `composer install` if they haven't been run. Init can't run without them.
3. Clean tree. Init rewrites files in place and git is the only undo. If `git status` is not clean, ask the developer to commit or stash.
4. Inputs. Ask for everything in one message:
   - Setup: project name (required), version (default `1.0.0`), capability sets to remove, optional features.
   - Manage: which features to turn on or off.

   Get the capability keys and feature keys from `node bin/init.js --list --json`; don't hardcode them. Show what the name turns into (namespace, package, text domain, main file) and wait for a yes.
5. Run it:

   ```bash
   npm run init -- --name="Acme Blog" --version=1.0.0 --yes --remove-examples=cron,rest --features=hmr
   npm run init -- --enable=tailwind --yes
   ```

   Bare `npm run init` opens the interactive wizard, which asks the same questions. Check `npm run init -- --help` before using a flag; don't invent one.
6. After:
   - If Tailwind was turned on, tell the developer to run `npm install`.
   - Report the new identity, the sets removed and kept, and the features changed. The engine's own output says what it removed, so you don't need to grep for it.

## Removing examples is one-shot

Init consumes the `// wp:example:<key>` markers when it removes a set, so a second run can't remove more. Get the set right the first time. Later changes are manual: add with the scaffold skill, remove by deleting the classes and their line in the module's `get_classes()` or `Main::CLASSES`.

## Setup with a feature brief

If the developer also describes features to build (say a Testimonial post type and a REST endpoint):

1. Keep the capability sets the brief needs and remove the rest in the same init run.
2. In each kept set the brief covers, delete the `Example*` classes and their tests, and make the module's `get_classes()` return `[]`. The module stays in `Main::CLASSES`.
3. Hand each feature to the scaffold skill, with the namespace, text domain and slug init produced so it doesn't have to work them out again.

Tell the developer that any `Example*` class left in a kept set is a demo and shouldn't ship.

## Don't

- Run a package manager other than the installs in step 2 without consent.
- Edit `.wp-scaffold.json` by hand.
- Commit, push or open a PR. Print those commands for the developer instead.
