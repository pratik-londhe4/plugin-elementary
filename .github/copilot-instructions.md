# Copilot review instructions

Project conventions are in `AGENTS.md`; the framework rules are in `.github/instructions/primitives-php.instructions.md`. Names such as `Project_Name` and `project-name` are placeholders, not mistakes. The framework lives in the gitignored `vendor/`, so you cannot see it.

When reviewing a pull request:

- Post one comment per problem, on the line where it is. When one cause spans several lines, comment once and name the other lines.
- If a new or changed class has no matching test in `tests/php/`, say so, even when there are more serious findings.
- Order findings by impact: security, then framework contract (`Singleton`, `Shareable`, `Loader`, abstracts, PSR-4), then WordPress correctness, then style.
- Skip anything PHPCS or PHPStan already reports, such as missing types or visibility.
- Don't invent findings for a correct implementation. No comments is a fine result.
- PHPCS wants `self::` in `final` classes and fully qualified exception classes (`\WP_Error`). Don't ask for `static::` or for `use` imports of those.
