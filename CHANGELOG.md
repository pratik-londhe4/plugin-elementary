# Changelog

All notable changes to this project are documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

<!-- In the skeleton, release-please writes each release below from the Conventional Commit pull request titles merged to main, so don't add entries under `## Unreleased` here. Projects made from the skeleton keep `## Unreleased` for `npm run release:changelog`. -->

## Unreleased

## [2.0.0](https://github.com/pratik-londhe4/plugin-elementary/compare/v1.0.1...v2.0.0) (2026-12-28)


### ⚠ BREAKING CHANGES

* **assets:** replace AssetLoaderTrait with AssetLoader class ([#668](https://github.com/pratik-londhe4/plugin-elementary/issues/668))

### Added

* add Copilot/AI instructions and framework instruction sync ([#670](https://github.com/pratik-londhe4/plugin-elementary/issues/670)) ([e605df0](https://github.com/pratik-londhe4/plugin-elementary/commit/e605df02954f5751dc2be55ca932ec265cbe3576))
* block HMR, BrowserSync, recursive asset builds ([#674](https://github.com/pratik-londhe4/plugin-elementary/issues/674)) ([0b9826c](https://github.com/pratik-londhe4/plugin-elementary/commit/0b9826ca3fc89a49fef0cc09868759e9a583985d))
* **components:** wire framework ComponentLoader ([81889e2](https://github.com/pratik-londhe4/plugin-elementary/commit/81889e2f5e248e32f6a3e7e2bab38447bafd1779))
* **encryption:** add a shared Encryption service over the framework Encryptor ([#676](https://github.com/pratik-londhe4/plugin-elementary/issues/676)) ([1b267c7](https://github.com/pratik-londhe4/plugin-elementary/commit/1b267c77027a4ccec9d83fa64e9f913f6e104d86))
* import plugin v2 from features-plugin-skeleton ([c394054](https://github.com/pratik-londhe4/plugin-elementary/commit/c39405426e2a039f44cc0a8c846753880a13e971))
* **init:** add opt-in dev-tools feature to the scaffold config ([#745](https://github.com/pratik-londhe4/plugin-elementary/issues/745)) ([05c59a7](https://github.com/pratik-londhe4/plugin-elementary/commit/05c59a773b171faa42cc26d844de2fc2d36b79f7))
* land the v2 pilot foundation on feature-plugin-skeleton-v2 (conflicts resolved) ([#736](https://github.com/pratik-londhe4/plugin-elementary/issues/736)) ([37511c2](https://github.com/pratik-londhe4/plugin-elementary/commit/37511c29f37aecb1244e67d580dc16cf1ee1ae7d))
* migrate eslint config ([985628e](https://github.com/pratik-londhe4/plugin-elementary/commit/985628e1e5faa81da850677e8d85ea373a0ed853))
* **scaffold:** delegate plugin setup to the shared wp-framework engine ([#681](https://github.com/pratik-londhe4/plugin-elementary/issues/681)) ([f88568c](https://github.com/pratik-londhe4/plugin-elementary/commit/f88568c34146ec38a907306d4fbc8d9890d2d339))
* update deps ([78944dd](https://github.com/pratik-londhe4/plugin-elementary/commit/78944dd995615dc01c2c76af676e63d1fe2837f6))
* update tooling versions ([e55790f](https://github.com/pratik-londhe4/plugin-elementary/commit/e55790f2ffba0e2d567d67033b119309f30da825))


### Fixed

* **assets:** register the editor script and style only when the build has them ([78f96ab](https://github.com/pratik-londhe4/plugin-elementary/commit/78f96ab36b482d6e27a7ae3af4c90cbc791be332))
* **blocks:** give the interactive example the plugin's text domain and store ([4d1c0fe](https://github.com/pratik-londhe4/plugin-elementary/commit/4d1c0fea96c01bcf14c11dcf2d576e33f93fe1e8))
* **blocks:** style the example blocks and guard their templates ([79f2370](https://github.com/pratik-londhe4/plugin-elementary/commit/79f2370a6102a2d2321ece7a8b2473ff9dbbed3b))
* **ci:** separate file and project lint commands ([#65](https://github.com/pratik-londhe4/plugin-elementary/issues/65)) ([2c4c7b9](https://github.com/pratik-londhe4/plugin-elementary/commit/2c4c7b92f149a23b267f6e881a536f6d68b69e64))
* **cli:** add WP-CLI commands on init ([#38](https://github.com/pratik-londhe4/plugin-elementary/issues/38)) ([f8be112](https://github.com/pratik-londhe4/plugin-elementary/commit/f8be112ccb1bb1cfa3f9946ba275795fc30dd5c3))
* **deps:** adjust markdownlint-cli overrides for @wordpress/scripts 36 ([9c9b808](https://github.com/pratik-londhe4/plugin-elementary/commit/9c9b8086279e96b494f350c0ff443ce8aaba4ad8))
* **deps:** consume the rtCamp lint configs as wp-tooling subpaths ([#737](https://github.com/pratik-londhe4/plugin-elementary/issues/737)) ([7dd8926](https://github.com/pratik-londhe4/plugin-elementary/commit/7dd89261dd55cc1e96c7334c8f3916cd8147bd22))
* **deps:** consume the rtCamp npm packages from their split branches ([d2110c2](https://github.com/pratik-londhe4/plugin-elementary/commit/d2110c268a88fc9b857165b34f11891c7acb6cf1))
* **deps:** consume the rtCamp npm packages from their split branches ([ebcd42f](https://github.com/pratik-londhe4/plugin-elementary/commit/ebcd42f69017aa457936a56927862b316100bd33))
* **deps:** override isomorphic-git to 1.38.6 for two path-traversal advisories ([bbdd4a7](https://github.com/pratik-londhe4/plugin-elementary/commit/bbdd4a7ed3d72b095e93117994865abc21bb9e1c))
* **deps:** patch 69 Dependabot security alerts ([5ca0596](https://github.com/pratik-londhe4/plugin-elementary/commit/5ca0596b3df52908e915164f6809bfcdab8e8e40))
* **deps:** patch 69 Dependabot security alerts ([d2f2a84](https://github.com/pratik-londhe4/plugin-elementary/commit/d2f2a84cc98b6d133af95a492593f763bba8726c))
* **deps:** pin eslint to 9.39.4; correct internal-testing recipe ([399c8e6](https://github.com/pratik-londhe4/plugin-elementary/commit/399c8e6413b88721f7115201c44c154e710efc07))
* **deps:** pin webpack-dev-server to 6.0.0 to stop the block editor reload loop ([bbdd4a7](https://github.com/pratik-londhe4/plugin-elementary/commit/bbdd4a7ed3d72b095e93117994865abc21bb9e1c))
* **deps:** require patched Node for CVE-2026-111497 ([#60](https://github.com/pratik-londhe4/plugin-elementary/issues/60)) ([22532ef](https://github.com/pratik-londhe4/plugin-elementary/commit/22532efe109ce4dd158d11e6d21698b6fd88f068))
* **deps:** resolve the rtCamp coding standards from their released mirrors ([636f80a](https://github.com/pratik-londhe4/plugin-elementary/commit/636f80a631d86abbcaec40c3fb127a5a851f74ff))
* **deps:** update @wordpress/scripts to 37 and refresh stale npm overrides ([#77](https://github.com/pratik-londhe4/plugin-elementary/issues/77)) ([d32154e](https://github.com/pratik-londhe4/plugin-elementary/commit/d32154e0de0a2f58f195643c0236a0068de49c1d))
* **deps:** update dev dependencies with security advisories ([#74](https://github.com/pratik-londhe4/plugin-elementary/issues/74)) ([c6e3bc5](https://github.com/pratik-londhe4/plugin-elementary/commit/c6e3bc5906511069b70d798f3681c858b86489c5))
* **dev-server:** read port settings as whole numbers only ([a156ace](https://github.com/pratik-londhe4/plugin-elementary/commit/a156aceba4d2bdf431a1f0e43b860de85126589b))
* **graphify:** find the uv-managed interpreter by package ([712325d](https://github.com/pratik-londhe4/plugin-elementary/commit/712325d210a22a0ea0ab152e38610d6a4dc1cc2a))
* **graphify:** report only an installed graphify, and drop stale doc notes ([d0dc836](https://github.com/pratik-londhe4/plugin-elementary/commit/d0dc8361907d2c16b75fcd2b6d572bb2d876aa21))
* **hmr:** give the plugin its own block dev server port ([fecb16d](https://github.com/pratik-londhe4/plugin-elementary/commit/fecb16ddc01c10d3232494376444fcaccb44a46e))
* **hmr:** move the block dev server off the wp-env port ([4a17210](https://github.com/pratik-londhe4/plugin-elementary/commit/4a17210f38ba1d29c4f1df7ee835d885d0916b00))
* **i18n:** include built JS strings in the POT and load script translations ([#98](https://github.com/pratik-londhe4/plugin-elementary/issues/98)) ([f292c84](https://github.com/pratik-londhe4/plugin-elementary/commit/f292c843f05152345619b568a2354b10fd5ea277))
* **init:** drop the docs workflow and starter descriptions ([#95](https://github.com/pratik-londhe4/plugin-elementary/issues/95)) ([8efe090](https://github.com/pratik-londhe4/plugin-elementary/commit/8efe0901f2bbdee0c5deafa0fbb039e3cee6ffcb))
* **init:** unlink example taxonomies when post-types is removed ([#82](https://github.com/pratik-londhe4/plugin-elementary/issues/82)) ([8f68921](https://github.com/pratik-londhe4/plugin-elementary/commit/8f68921c31149acdf888a855374cb584cc8c4344))
* **lint:** declare the WordPress packages the blocks import, clear ESLint ([3c89406](https://github.com/pratik-londhe4/plugin-elementary/commit/3c894063e0be611b39c2eeded5afb5eee4991f62))
* **lint:** declare the WordPress packages the blocks import, clear ESLint ([43db2ca](https://github.com/pratik-londhe4/plugin-elementary/commit/43db2ca0377eb2240511831ac8a4e4ac8437a0f9))
* order in package.json ([0764b1b](https://github.com/pratik-londhe4/plugin-elementary/commit/0764b1be6bbd17ed22baa8087313656cc58adcc0))
* **phpstan:** mark node_modules as an optional exclude ([66fce9a](https://github.com/pratik-londhe4/plugin-elementary/commit/66fce9a3ffd7845da1e2d3cd8786083279fab8fb))
* **phpstan:** mark node_modules as an optional exclude ([28d4ae5](https://github.com/pratik-londhe4/plugin-elementary/commit/28d4ae52b729e0e6fa48eb9e73c6476974fe1b1e))
* **release:** ship a .distignore so release:zip packs only the plugin ([ec04d38](https://github.com/pratik-londhe4/plugin-elementary/commit/ec04d38c6667737a3e12aa2c859101164e7b2b1f))
* **release:** ship a .distignore so release:zip packs only the plugin ([6c830f9](https://github.com/pratik-londhe4/plugin-elementary/commit/6c830f9658c87a696027e02272eac72b40e82804))
* **release:** ship src/components in the release zip ([#83](https://github.com/pratik-londhe4/plugin-elementary/issues/83)) ([0ef1525](https://github.com/pratik-londhe4/plugin-elementary/commit/0ef1525c932695ff33e7e6c970da507628532d51))
* remove [@wordpress](https://github.com/wordpress) ignore ([982fbd6](https://github.com/pratik-londhe4/plugin-elementary/commit/982fbd641dae808b22c3fab1e2d8d011e3dffe2d))
* revert the ranges ([3e77790](https://github.com/pratik-londhe4/plugin-elementary/commit/3e777909cefc29ca7fc1efe0f541d353255c7232))
* **scripts:** keep npm run lint and npm test to the checks ([b7e0872](https://github.com/pratik-londhe4/plugin-elementary/commit/b7e08727b03de05dbd535abfd477acec188931d1))
* **shortcode:** render a title or content of "0" ([d8aa31d](https://github.com/pratik-londhe4/plugin-elementary/commit/d8aa31dc588711c43f0c86156b732c8b8a888abd))
* **test:** derive the transient key length from the prefix ([#122](https://github.com/pratik-londhe4/plugin-elementary/issues/122)) ([5ac0d5e](https://github.com/pratik-londhe4/plugin-elementary/commit/5ac0d5ed2a3fb7e9bbdc9f307ab76c5867dba741))
* **test:** run multisite tests in wp-env and reuse a running test env ([#96](https://github.com/pratik-londhe4/plugin-elementary/issues/96)) ([e9af097](https://github.com/pratik-londhe4/plugin-elementary/commit/e9af09790cc7ad047d5b76f32fe8b82fbb387b5a))
* **util:** keep get_data() inside inc/data ([c2b8e9f](https://github.com/pratik-londhe4/plugin-elementary/commit/c2b8e9fc89493c5f507c3c0efe5565e65924762c))


### Changed

* **composer:** lock rtcamp/wp-primitives in place of wp-framework ([73069d4](https://github.com/pratik-londhe4/plugin-elementary/commit/73069d43ba276cae709e5abdc818823209e12e52))
* **deps-dev:** adopt rtcamp/wp-phpcs 2 ([#107](https://github.com/pratik-londhe4/plugin-elementary/issues/107)) ([ab254c6](https://github.com/pratik-londhe4/plugin-elementary/commit/ab254c66b9c2b1c714e5fd4c6302b4d6acb1fa69))
* **deps-dev:** bump @babel/core from 7.29.19 to 7.29.21 ([#127](https://github.com/pratik-londhe4/plugin-elementary/issues/127)) ([87b1c33](https://github.com/pratik-londhe4/plugin-elementary/commit/87b1c330b5e6df0ffb426c5b4f66693369d64256))
* **deps-dev:** bump @babel/core from 7.29.7 to 7.29.19 ([#88](https://github.com/pratik-londhe4/plugin-elementary/issues/88)) ([e018895](https://github.com/pratik-londhe4/plugin-elementary/commit/e0188951ec0e249067bbc276368f4cb915e22b32))
* **deps-dev:** bump @eslint-community/eslint-plugin-eslint-comments ([694c48a](https://github.com/pratik-londhe4/plugin-elementary/commit/694c48a829a9cbfe7a0bc3a8f2158daaf43d88b3))
* **deps-dev:** bump @eslint-community/eslint-plugin-eslint-comments from 4.7.2 to 4.8.1 ([#44](https://github.com/pratik-londhe4/plugin-elementary/issues/44)) ([694c48a](https://github.com/pratik-londhe4/plugin-elementary/commit/694c48a829a9cbfe7a0bc3a8f2158daaf43d88b3))
* **deps-dev:** bump @wordpress/babel-preset-default ([8f7ffc7](https://github.com/pratik-londhe4/plugin-elementary/commit/8f7ffc7361eabb51576564660c650044c446cc39))
* **deps-dev:** bump @wordpress/babel-preset-default ([033374c](https://github.com/pratik-londhe4/plugin-elementary/commit/033374ca2fd6a9a562667f824ef3c07910e1027d))
* **deps-dev:** bump @wordpress/babel-preset-default from 10.0.0 to 10.1.0 ([#71](https://github.com/pratik-londhe4/plugin-elementary/issues/71)) ([033374c](https://github.com/pratik-londhe4/plugin-elementary/commit/033374ca2fd6a9a562667f824ef3c07910e1027d))
* **deps-dev:** bump @wordpress/babel-preset-default from 10.1.0 to 10.4.1 ([#146](https://github.com/pratik-londhe4/plugin-elementary/issues/146)) ([8f7ffc7](https://github.com/pratik-londhe4/plugin-elementary/commit/8f7ffc7361eabb51576564660c650044c446cc39))
* **deps-dev:** bump @wordpress/browserslist-config ([89174ac](https://github.com/pratik-londhe4/plugin-elementary/commit/89174ac7e26e96665dd42a08c22aacddaf896d6b))
* **deps-dev:** bump @wordpress/browserslist-config from 6.47.0 to 6.56.0 ([6fc0712](https://github.com/pratik-londhe4/plugin-elementary/commit/6fc0712ecc15230fcb89859ab46bdc0526450764))
* **deps-dev:** bump @wordpress/browserslist-config from 7.0.0 to 7.4.1 ([#130](https://github.com/pratik-londhe4/plugin-elementary/issues/130)) ([7c1e230](https://github.com/pratik-londhe4/plugin-elementary/commit/7c1e2309eb9cfc4f423f8d52c591d659a2000595))
* **deps-dev:** bump @wordpress/env from 12.3.0 to 12.4.1 ([#149](https://github.com/pratik-londhe4/plugin-elementary/issues/149)) ([91daa0d](https://github.com/pratik-londhe4/plugin-elementary/commit/91daa0d4e596a692e05fee315cf4509e161219e1))
* **deps-dev:** bump @wordpress/eslint-plugin from 27.0.0 to 30.0.1 ([#128](https://github.com/pratik-londhe4/plugin-elementary/issues/128)) ([5a3d2ae](https://github.com/pratik-londhe4/plugin-elementary/commit/5a3d2ae2d2bcacad9a2a596dab8f1d91a902c381))
* **deps-dev:** bump @wordpress/interactivity from 6.52.0 to 6.56.0 ([bc66add](https://github.com/pratik-londhe4/plugin-elementary/commit/bc66add8b4e00025a362d875a941496415269e6d))
* **deps-dev:** bump @wordpress/interactivity from 6.52.0 to 6.56.0 ([495f12b](https://github.com/pratik-londhe4/plugin-elementary/commit/495f12b322482c5ecce1436cfce5e6913854b7a5))
* **deps-dev:** bump @wordpress/server-side-render from 7.0.0 to 7.1.0 ([#70](https://github.com/pratik-londhe4/plugin-elementary/issues/70)) ([e5272c9](https://github.com/pratik-londhe4/plugin-elementary/commit/e5272c9eb8ee0ab5d0e664b1c6ea32ccf6adb8b8))
* **deps-dev:** bump browserslist from 4.28.2 to 4.29.2 ([5e264da](https://github.com/pratik-londhe4/plugin-elementary/commit/5e264da0f66bfc8df2e58101712f71895c806bdb))
* **deps-dev:** bump browserslist from 4.28.2 to 4.29.2 ([7420d6d](https://github.com/pratik-londhe4/plugin-elementary/commit/7420d6d4462f230a2ca5293dec80d6b4f0a75898))
* **deps-dev:** bump browserslist from 4.29.2 to 4.29.6 ([#89](https://github.com/pratik-londhe4/plugin-elementary/issues/89)) ([0bc21f2](https://github.com/pratik-londhe4/plugin-elementary/commit/0bc21f20bad520abb9d7d3c26e019295544cb7d1))
* **deps-dev:** bump cross-spawn from 7.0.6 to 7.1.2 ([#109](https://github.com/pratik-londhe4/plugin-elementary/issues/109)) ([9273993](https://github.com/pratik-londhe4/plugin-elementary/commit/927399390266db6cd47af2c7847767f901d06d43))
* **deps-dev:** bump eslint from 10.5.0 to 10.14.0 ([#72](https://github.com/pratik-londhe4/plugin-elementary/issues/72)) ([19c692a](https://github.com/pratik-londhe4/plugin-elementary/commit/19c692a3da3a8cc0d71fcfc2427b738988c6cc06))
* **deps-dev:** bump eslint-import-resolver-typescript ([f537c1b](https://github.com/pratik-londhe4/plugin-elementary/commit/f537c1b4bee5eba6be0cee0b88cd24c92c577671))
* **deps-dev:** bump eslint-import-resolver-typescript ([a1c78df](https://github.com/pratik-londhe4/plugin-elementary/commit/a1c78dfe9b8910d2d7f7f1308cc4797b08ee3f12))
* **deps-dev:** bump eslint-import-resolver-typescript from 4.4.4 to 4.4.5 ([#47](https://github.com/pratik-londhe4/plugin-elementary/issues/47)) ([a1c78df](https://github.com/pratik-londhe4/plugin-elementary/commit/a1c78dfe9b8910d2d7f7f1308cc4797b08ee3f12))
* **deps-dev:** bump eslint-import-resolver-typescript from 4.4.5 to 4.4.6 ([#144](https://github.com/pratik-londhe4/plugin-elementary/issues/144)) ([f537c1b](https://github.com/pratik-londhe4/plugin-elementary/commit/f537c1b4bee5eba6be0cee0b88cd24c92c577671))
* **deps-dev:** bump eslint-plugin-jest from 29.15.2 to 29.17.0 ([#67](https://github.com/pratik-londhe4/plugin-elementary/issues/67)) ([5488f09](https://github.com/pratik-londhe4/plugin-elementary/commit/5488f095cf753719dfa515cf09f35db088134a61))
* **deps-dev:** bump eslint-plugin-jest from 29.17.5 to 29.18.2 ([#145](https://github.com/pratik-londhe4/plugin-elementary/issues/145)) ([304406b](https://github.com/pratik-londhe4/plugin-elementary/commit/304406bd452f004bd7dccd90b6cc93641ffdca67))
* **deps-dev:** bump jest from 30.5.0 to 30.5.2 ([#42](https://github.com/pratik-londhe4/plugin-elementary/issues/42)) ([aec9447](https://github.com/pratik-londhe4/plugin-elementary/commit/aec9447c56fa9bd165a37fcb30ed96e69f1b1a2c))
* **deps-dev:** bump jest-environment-jsdom from 30.5.0 to 30.5.2 ([#46](https://github.com/pratik-londhe4/plugin-elementary/issues/46)) ([00dd8a3](https://github.com/pratik-londhe4/plugin-elementary/commit/00dd8a3bd21f575166e8791305f6d46ce52eb54c))
* **deps-dev:** bump lint-staged from 17.6.2 to 17.7.1 ([#148](https://github.com/pratik-londhe4/plugin-elementary/issues/148)) ([fd894a4](https://github.com/pratik-londhe4/plugin-elementary/commit/fd894a41c6ab50047be613556e0f6541a1425b4f))
* **deps-dev:** bump phpstan/extension-installer from 1.4.3 to 1.4.4 ([#114](https://github.com/pratik-londhe4/plugin-elementary/issues/114)) ([fb1056c](https://github.com/pratik-londhe4/plugin-elementary/commit/fb1056c56b69de5edfe3988495b78fbbaa7b16da))
* **deps-dev:** bump phpstan/phpstan-deprecation-rules ([7763f86](https://github.com/pratik-londhe4/plugin-elementary/commit/7763f86e12d69658916914b1c87534c893966d10))
* **deps-dev:** bump phpstan/phpstan-deprecation-rules ([2e36441](https://github.com/pratik-londhe4/plugin-elementary/commit/2e36441f378336a70282a597cec7c08f59fbc8b7))
* **deps-dev:** bump phpstan/phpstan-deprecation-rules from 2.0.4 to 2.0.5 ([c165ce4](https://github.com/pratik-londhe4/plugin-elementary/commit/c165ce4dff9ee3d441236345707e2b4d8a8d5f21))
* **deps-dev:** bump phpstan/phpstan-deprecation-rules from 2.0.5 to 2.0.7 ([#115](https://github.com/pratik-londhe4/plugin-elementary/issues/115)) ([7763f86](https://github.com/pratik-londhe4/plugin-elementary/commit/7763f86e12d69658916914b1c87534c893966d10))
* **deps-dev:** bump phpstan/phpstan-phpunit from 2.0.16 to 2.0.19 ([d89dec4](https://github.com/pratik-londhe4/plugin-elementary/commit/d89dec45d046fb051055a0ee535b8c93b0e4c51d))
* **deps-dev:** bump phpstan/phpstan-phpunit from 2.0.16 to 2.0.19 ([df00b1e](https://github.com/pratik-londhe4/plugin-elementary/commit/df00b1eb53799e5d30134ab6e3b43bda19dd0a8c))
* **deps-dev:** bump phpstan/phpstan-phpunit from 2.0.21 to 2.1.1 ([#54](https://github.com/pratik-londhe4/plugin-elementary/issues/54)) ([6fdeefa](https://github.com/pratik-londhe4/plugin-elementary/commit/6fdeefa0d6e8507438b5caa4d429f3d6b1379191))
* **deps-dev:** bump phpstan/phpstan-phpunit from 2.1.1 to 2.1.11 ([#120](https://github.com/pratik-londhe4/plugin-elementary/issues/120)) ([65581c1](https://github.com/pratik-londhe4/plugin-elementary/commit/65581c1bcf39fb399d2c64268a567ccdf855cfbf))
* **deps-dev:** bump terser from 5.51.2 to 5.51.4 ([#110](https://github.com/pratik-londhe4/plugin-elementary/issues/110)) ([af0e166](https://github.com/pratik-londhe4/plugin-elementary/commit/af0e166a0f5fafd9d972c99b96fb7d59475f40e0))
* **deps-dev:** bump webpack-dev-server from 6.0.0 to 6.4.1 ([#132](https://github.com/pratik-londhe4/plugin-elementary/issues/132)) ([439e3d9](https://github.com/pratik-londhe4/plugin-elementary/commit/439e3d974bd088b4c7bd6f62b3aa254da6d52d90))
* **deps-dev:** bump wp-phpunit/wp-phpunit from 6.9.4 to 7.1.1 ([9163874](https://github.com/pratik-londhe4/plugin-elementary/commit/916387457cfa45a5fa196a31af736e304e138acf))
* **deps-dev:** bump wp-phpunit/wp-phpunit from 6.9.4 to 7.1.1 ([9157a17](https://github.com/pratik-londhe4/plugin-elementary/commit/9157a1700a55ea696e01f0350cf0bf668b8c425c))
* **deps-dev:** bump wp-phpunit/wp-phpunit from 7.1.1 to 7.1.3 ([#62](https://github.com/pratik-londhe4/plugin-elementary/issues/62)) ([c354c0e](https://github.com/pratik-londhe4/plugin-elementary/commit/c354c0e7028598a052975665b01e555c02cc35a4))
* **deps-dev:** bump wp-phpunit/wp-phpunit from 7.1.3 to 7.2.0 ([#121](https://github.com/pratik-londhe4/plugin-elementary/issues/121)) ([bb68ded](https://github.com/pratik-londhe4/plugin-elementary/commit/bb68dedf9295ac38b7b70f1144420791c20bc95e))
* **deps-dev:** move to @rtcamp/eslint-config 2 and its Jest entry ([#84](https://github.com/pratik-londhe4/plugin-elementary/issues/84)) ([2deec1a](https://github.com/pratik-londhe4/plugin-elementary/commit/2deec1a9e9ce6f436a831845d3b3a5a9ffa5d218))
* **deps:** bump actions/upload-pages-artifact from 5.0.0 to 5.0.1 ([#142](https://github.com/pratik-londhe4/plugin-elementary/issues/142)) ([0a1047f](https://github.com/pratik-londhe4/plugin-elementary/commit/0a1047f6accd198889ebb7a11466afcb0863ab0f))
* **deps:** bump amannn/action-semantic-pull-request ([2918ecf](https://github.com/pratik-londhe4/plugin-elementary/commit/2918ecf5b6b0db0f3695655ff0eff3fed1c4a5e0))
* **deps:** bump amannn/action-semantic-pull-request from 6.1.1 to 6.1.4 ([#104](https://github.com/pratik-londhe4/plugin-elementary/issues/104)) ([2918ecf](https://github.com/pratik-londhe4/plugin-elementary/commit/2918ecf5b6b0db0f3695655ff0eff3fed1c4a5e0))
* **deps:** bump googleapis/release-please-action from 5.0.0 to 5.0.3 ([#119](https://github.com/pratik-londhe4/plugin-elementary/issues/119)) ([5fdb536](https://github.com/pratik-londhe4/plugin-elementary/commit/5fdb536a9c9f5f117bb11efd1e8b8da57c747b75))
* **deps:** bump googleapis/release-please-action from 5.0.3 to 5.0.4 ([#143](https://github.com/pratik-londhe4/plugin-elementary/issues/143)) ([4b50a8d](https://github.com/pratik-londhe4/plugin-elementary/commit/4b50a8d3af2b9d915adcea51517b2aa89f1033cc))
* **deps:** bump postcss-selector-parser ([#137](https://github.com/pratik-londhe4/plugin-elementary/issues/137)) ([79f68ec](https://github.com/pratik-londhe4/plugin-elementary/commit/79f68ecd571de89ea7f026bc7f7f524f79156ac7))
* **deps:** combine eight Dependabot updates ([d2af395](https://github.com/pratik-londhe4/plugin-elementary/commit/d2af39595591c0d48a03f55aca1ea01b2d3b1848))
* **deps:** combine eight Dependabot updates ([3c8de63](https://github.com/pratik-londhe4/plugin-elementary/commit/3c8de63f8154537d9f1f512d4298a4f49cd6ad11))
* **deps:** match package versions with theme-elementary and WordPress 6.9 ([#138](https://github.com/pratik-londhe4/plugin-elementary/issues/138)) ([447a40b](https://github.com/pratik-londhe4/plugin-elementary/commit/447a40b3ec3abe149e962dd626041682c327c50f))
* **deps:** upgrade @wordpress/scripts to 36 and keep Jest ([75dafc7](https://github.com/pratik-londhe4/plugin-elementary/commit/75dafc78ac2ed0fd3c91bc703a1a91292d26808f))
* **deps:** upgrade @wordpress/scripts to 36 and keep Jest ([e0cd54d](https://github.com/pratik-londhe4/plugin-elementary/commit/e0cd54deeee26373737151c3ecde1d1c5d3222e2))
* **lint:** accept Tailwind v4 at-rules in stylelint ([d918ede](https://github.com/pratik-londhe4/plugin-elementary/commit/d918ede98bf777c0fac7c70d0b6e010b199e6ee5))
* require WordPress 6.9 or newer ([#136](https://github.com/pratik-londhe4/plugin-elementary/issues/136)) ([11d7251](https://github.com/pratik-londhe4/plugin-elementary/commit/11d72516042636508253cc56614e46c81f4b0521))


### Code Refactoring

* **assets:** replace AssetLoaderTrait with AssetLoader class ([#668](https://github.com/pratik-londhe4/plugin-elementary/issues/668)) ([7bd0365](https://github.com/pratik-londhe4/plugin-elementary/commit/7bd0365b6952001fc2c6891f51655cd6239a6cc1))

## [1.0.1](https://github.com/rtCamp/plugin-elementary/compare/v1.0.0...v1.0.1) (2026-11-12)


### Fixed

* **ci:** separate file and project lint commands ([#65](https://github.com/rtCamp/plugin-elementary/issues/65)) ([2c4c7b9](https://github.com/rtCamp/plugin-elementary/commit/2c4c7b92f149a23b267f6e881a536f6d68b69e64))
* **deps:** override isomorphic-git to 1.38.6 for two path-traversal advisories ([bbdd4a7](https://github.com/rtCamp/plugin-elementary/commit/bbdd4a7ed3d72b095e93117994865abc21bb9e1c))
* **deps:** pin webpack-dev-server to 6.0.0 to stop the block editor reload loop ([bbdd4a7](https://github.com/rtCamp/plugin-elementary/commit/bbdd4a7ed3d72b095e93117994865abc21bb9e1c))
* **deps:** require patched Node for CVE-2026-111497 ([#60](https://github.com/rtCamp/plugin-elementary/issues/60)) ([22532ef](https://github.com/rtCamp/plugin-elementary/commit/22532efe109ce4dd158d11e6d21698b6fd88f068))
* **deps:** update @wordpress/scripts to 37 and refresh stale npm overrides ([#77](https://github.com/rtCamp/plugin-elementary/issues/77)) ([d32154e](https://github.com/rtCamp/plugin-elementary/commit/d32154e0de0a2f58f195643c0236a0068de49c1d))
* **deps:** update dev dependencies with security advisories ([#74](https://github.com/rtCamp/plugin-elementary/issues/74)) ([c6e3bc5](https://github.com/rtCamp/plugin-elementary/commit/c6e3bc5906511069b70d798f3681c858b86489c5))


### Changed

* **deps-dev:** bump @eslint-community/eslint-plugin-eslint-comments ([694c48a](https://github.com/rtCamp/plugin-elementary/commit/694c48a829a9cbfe7a0bc3a8f2158daaf43d88b3))
* **deps-dev:** bump @eslint-community/eslint-plugin-eslint-comments from 4.7.2 to 4.8.1 ([#44](https://github.com/rtCamp/plugin-elementary/issues/44)) ([694c48a](https://github.com/rtCamp/plugin-elementary/commit/694c48a829a9cbfe7a0bc3a8f2158daaf43d88b3))
* **deps-dev:** bump @wordpress/babel-preset-default ([033374c](https://github.com/rtCamp/plugin-elementary/commit/033374ca2fd6a9a562667f824ef3c07910e1027d))
* **deps-dev:** bump @wordpress/babel-preset-default from 10.0.0 to 10.1.0 ([#71](https://github.com/rtCamp/plugin-elementary/issues/71)) ([033374c](https://github.com/rtCamp/plugin-elementary/commit/033374ca2fd6a9a562667f824ef3c07910e1027d))
* **deps-dev:** bump @wordpress/server-side-render from 7.0.0 to 7.1.0 ([#70](https://github.com/rtCamp/plugin-elementary/issues/70)) ([e5272c9](https://github.com/rtCamp/plugin-elementary/commit/e5272c9eb8ee0ab5d0e664b1c6ea32ccf6adb8b8))
* **deps-dev:** bump eslint from 10.5.0 to 10.14.0 ([#72](https://github.com/rtCamp/plugin-elementary/issues/72)) ([19c692a](https://github.com/rtCamp/plugin-elementary/commit/19c692a3da3a8cc0d71fcfc2427b738988c6cc06))
* **deps-dev:** bump eslint-import-resolver-typescript ([a1c78df](https://github.com/rtCamp/plugin-elementary/commit/a1c78dfe9b8910d2d7f7f1308cc4797b08ee3f12))
* **deps-dev:** bump eslint-import-resolver-typescript from 4.4.4 to 4.4.5 ([#47](https://github.com/rtCamp/plugin-elementary/issues/47)) ([a1c78df](https://github.com/rtCamp/plugin-elementary/commit/a1c78dfe9b8910d2d7f7f1308cc4797b08ee3f12))
* **deps-dev:** bump eslint-plugin-jest from 29.15.2 to 29.17.0 ([#67](https://github.com/rtCamp/plugin-elementary/issues/67)) ([5488f09](https://github.com/rtCamp/plugin-elementary/commit/5488f095cf753719dfa515cf09f35db088134a61))
* **deps-dev:** bump jest from 30.5.0 to 30.5.2 ([#42](https://github.com/rtCamp/plugin-elementary/issues/42)) ([aec9447](https://github.com/rtCamp/plugin-elementary/commit/aec9447c56fa9bd165a37fcb30ed96e69f1b1a2c))
* **deps-dev:** bump jest-environment-jsdom from 30.5.0 to 30.5.2 ([#46](https://github.com/rtCamp/plugin-elementary/issues/46)) ([00dd8a3](https://github.com/rtCamp/plugin-elementary/commit/00dd8a3bd21f575166e8791305f6d46ce52eb54c))
* **deps-dev:** bump phpstan/phpstan-phpunit from 2.0.21 to 2.1.1 ([#54](https://github.com/rtCamp/plugin-elementary/issues/54)) ([6fdeefa](https://github.com/rtCamp/plugin-elementary/commit/6fdeefa0d6e8507438b5caa4d429f3d6b1379191))
* **deps-dev:** bump wp-phpunit/wp-phpunit from 7.1.1 to 7.1.3 ([#62](https://github.com/rtCamp/plugin-elementary/issues/62)) ([c354c0e](https://github.com/rtCamp/plugin-elementary/commit/c354c0e7028598a052975665b01e555c02cc35a4))

## 1.0.0 - 2026-10-01

### Added

- Framework-service example modules demonstrating the shared wp-primitives engine.
- Conventional-commit git hook and `release:bump` / `release:changelog` / `release:zip` scripts, provided by `@rtcamp/wp-tooling`.
- Developer documentation: Getting Started, Initialization, Local development, Included features, Scaffolding, Blocks and assets, and Tailwind guides, published through a Docusaurus workflow.
- `CONTRIBUTING.md` and maintainer guidance under `docs/internal/`.
- A `.distignore`, so `release:zip` packs only the files the plugin ships.

### Changed

- **Renamed from `features-plugin-skeleton` to `plugin-elementary`** and moved to the
  `rtCamp/plugin-elementary` repository, aligning it with the sibling `theme-elementary`.
  The scaffold placeholder tokens (`Project_Name`, `project-name`) are unchanged. The
  Composer package is now `rtcamp/plugin-elementary`, matching the repository, and
  `npm run init` still replaces it with `rtcamp/<slug>-features`.
- Updated the shared engine dependency from `rtcamp/wp-framework` to `rtcamp/wp-primitives ^2.1`.
- Adopted the rtCamp shared coding standards from the common packages (PHPCS, PHPStan, ESLint, Stylelint).
- Rewrote `README.md` and `DEVELOPMENT.md` as entry points that link framework API detail to `rtcamp/wp-primitives`.
- Installs `@rtcamp/eslint-config`, `@rtcamp/stylelint-config` and `@rtcamp/wp-tooling` from the npm registry, and `rtcamp/wp-primitives`, `rtcamp/wp-phpcs` and `rtcamp/wp-phpstan` from Packagist, instead of git branches and VCS repositories.
- `@wordpress/scripts` 36. JS tests run through `wp-scripts test-unit-jest`, with `jest` and `jest-environment-jsdom` as direct dev dependencies.
- PHP tests run in their own wp-env environment (`.wp-env.tests.json`), so they never touch the development site.
- CI calls [rtCamp/wp-shared-workflows](https://github.com/rtCamp/wp-shared-workflows) at `@v1`.

### Removed

- The pilot-era quick start and internal-testing guides (superseded by the new guides and maintainer docs).

### Fixed

- `composer phpstan` works on a checkout without `node_modules`.

### Security

- Fixes every open npm and Composer security advisory in the plugin's dependencies.
