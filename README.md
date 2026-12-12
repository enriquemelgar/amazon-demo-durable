# Amazon Playwright Test

A minimal Playwright project with one test that searches Amazon and verifies that a result is found.

## Run locally

```bash
npm install
npx playwright install --with-deps chromium
npm test
```

To search for a different item:

```bash
ITEM_NAME="mechanical keyboard" npm test
```

The GitHub Actions workflow runs the test on pushes and pull requests.
