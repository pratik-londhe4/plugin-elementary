# Tailwind CSS

Tailwind v4 is optional and off by default. Turning it on adds an entry stylesheet that the asset build compiles and the plugin enqueues on the front end.

## Enable

```bash
npm run init -- --enable=tailwind --yes
npm install
```

Turning it on changes:

| Change | Detail |
| --- | --- |
| `src/css/tailwind.css` | Entry file with `@import "tailwindcss";` and `@source "../../";`, which scans the plugin for class names. Edit it as you like. |
| `postcss.config.js` | Re-exports `@rtcamp/tailwind-config/postcss`. |
| `package.json` | Adds `tailwindcss`, `@tailwindcss/postcss` and `@rtcamp/tailwind-config` as dev dependencies. |
| Main plugin file | Sets `ACME_CONTENT_FEATURES_ENABLE_TAILWIND` to `true`. |

## Build and enqueue

`build:assets` compiles `src/css/tailwind.css` to `assets/build/css/tailwind.css`, and `inc/Core/Assets.php` enqueues it on the front end as `acme-content-features-tailwind` when Tailwind is on. That is decided at enqueue time:

1. The `acme_content_features_tailwind_enabled` filter, which a theme or plugin can use per request.
2. Its default, the `ACME_CONTENT_FEATURES_ENABLE_TAILWIND` constant. Define it in `wp-config.php` to force one environment on or off.

```php
add_filter( 'acme_content_features_tailwind_enabled', '__return_false' );
```

To check it, add a class such as `text-red-600` to a template, run `npm run build:dev`, and look for the class in `assets/build/css/tailwind.css` and on the front end.

## Disable

```bash
npm run init -- --disable=tailwind --yes
```

This sets the constant back to `false`, deletes `src/css/tailwind.css` and `postcss.config.js`, and removes the three dev dependencies from `package.json`. Run `npm install` afterwards to update `node_modules` and the lockfile.

Tailwind is documented at [tailwindcss.com](https://tailwindcss.com/docs); the shared PostCSS preset is in [wp-tooling](https://github.com/rtCamp/wp-tooling).

