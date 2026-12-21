# Repository workflows

## Local checks

Run `npm run check` and `npm test` before opening a pull request. These commands use the Node.js standard library and do not install dependencies.

## Continuous integration

The Validate repository workflow runs those same commands for pushes and pull requests. A failing check should be fixed before merging.

## Pull requests and issues

Use the supplied templates to provide reproducible bug reports and focused change descriptions. Repository-specific contribution and support details are in `.github/CONTRIBUTING.md` and `.github/SUPPORT.md`.
