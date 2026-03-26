# AQA-Taxer

E2E automation project for certificate upload validation using `TypeScript + Playwright`.

## Implemented Scenario

The automated test covers the following flow:

1. Open the application page
2. Start the project from the StackBlitz landing page
3. Upload a certificate via drag-and-drop
4. Verify the uploaded certificate in the certificates list
5. Verify the certificate details table against data parsed from the uploaded `.cer` file

## Tech Stack

- `TypeScript`
- `Playwright`
- Node.js built-in `crypto.X509Certificate` for certificate parsing

## Project Structure

- [tests/certificate-upload.spec.ts](./tests/certificate-upload.spec.ts) - main E2E scenario
- [tests/helper.ts](./tests/helper.ts) - certificate parsing helper
- [src/pages/home.page.ts](./src/pages/home.page.ts) - page object for the tested page

## How to Run

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run tests in debug mode:

```bash
npm run test:debug
```

## Notes

- The application uses drag-and-drop certificate upload, so the test simulates a drop event instead of using a file input.
- Certificate details are validated against values parsed directly from the uploaded certificate file.

## Bugs Found

### Bug 1: Incorrect button label and placement for adding a certificate

- Actual: the button is labeled `Завантажити` and placed below the certificates list
- Expected: the button should be labeled `Додати` and placed above the certificates list

### Bug 2: `Valid From` and `Valid To` fields are displayed in reverse order and have incorrect labels

- Actual: `ValidTill` is displayed before `ValidFrom`
- Expected: `Valid From` should be displayed before `Valid To`

### Bug 3: Incorrect labels and data source for `Common Name` and `Issuer CN`

- Actual UI labels: `SubjectCN:` and `IssuerCN:`
- Expected labels: `Common Name:` and `Issuer CN:`
- Actual behavior: values are not taken from OID `2.5.4.3` (`commonName`), but from a hardcoded element index

Technical note:

```js
function parseName(nameAttrs, oid) {
  const name = nameAttrs[3];
  return name.sub[0].sub[1].content();
}
```

The `oid` parameter is not used.
