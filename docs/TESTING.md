# Testing

The repository uses Node.js built-in tooling; no package installation is required.

Run the repository checks:

```sh
npm run check
npm test
```

The check command validates local assets referenced by `index.html` and parses the game script. The test suite checks a small set of document-level expectations. For visual or interaction changes, also open `index.html` in a modern browser and try the affected controls at desktop and mobile widths.
