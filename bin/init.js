#! /usr/bin/env node

/* eslint no-console: 0 */

/**
 * Plugin setup; thin wrapper that delegates to the shared init engine in
 * `@rtcamp/wp-tooling`, passing this plugin's bin/scaffold.config.js.
 *
 * Requires `npm install`. Invoke with `npm run init`. Help and the flag list
 * are printed by the engine (single source of truth); run
 * `npm run init -- --help` to see them.
 */

/**
 * External dependencies
 */
const path = require( 'path' );

/**
 * Internal dependencies
 */
const config = require( './scaffold.config' );

const argv = process.argv.slice( 2 );

// Help and list output can be piped (`--list --json`), and process.exit() can
// truncate a pipe, so those runs exit on their own.
const isQuery =
	argv.includes( '--help' ) ||
	argv.includes( '-h' ) ||
	argv.includes( '--list' ) ||
	argv.includes( '--json' );

let run;
try {
	( { run } = require( '@rtcamp/wp-tooling/init' ) );
} catch ( err ) {
	if ( argv.includes( '--json' ) ) {
		// Keep the machine contract even before dependencies are installed:
		// exactly one JSON error line on stderr, exit 1.
		process.stderr.write(
			`${ JSON.stringify( {
				code: 'EENGINEMISSING',
				message:
					'Could not load @rtcamp/wp-tooling/init - run `npm install` (pilot: `npm install --install-links`).',
			} ) }\n`
		);
		process.exit( 1 );
	}
	if ( argv.includes( '--help' ) || argv.includes( '-h' ) ) {
		console.log(
			`Usage: npm run init -- [options]   (or: node bin/init.js [options])

Set up or manage this plugin via the shared @rtcamp/wp-tooling init engine.
The engine is not installed yet - run \`npm install\` (pilot:
\`npm install --install-links\`), then re-run \`npm run init -- --help\`
for the full option list.`
		);
		process.exit( 0 );
	}
	console.error(
		'\nCould not load the init engine from @rtcamp/wp-tooling.'
	);
	console.error( 'Ensure dependencies are installed (`npm install`).\n' );
	console.error( err.message );
	process.exit( 1 );
}

run( config, { root: path.resolve( __dirname, '..' ) } )
	.then( () => {
		if ( isQuery ) {
			process.exitCode = process.exitCode || 0;
			return;
		}
		process.exit( process.exitCode || 0 );
	} )
	.catch( ( err ) => {
		console.error( err );
		process.exit( 1 );
	} );
