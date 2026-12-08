# Identity Select Solution - SVI Custom Elements

This example demonstrates how to create an identity select solution extension using the SVI Custom Elements API.

Please refer to [@sassoftware/vi-api/elements](https://www.npmjs.com/package/@sassoftware/vi-api) for further guidance on which custom elements are provided by SAS Visual Investigator.

### Prerequisites

You must have access to a deployment of SAS Visual Investigator on SAS Viya 4 to use the documented tools.

## How to use

This project was generated using [@sassoftware/vi-solution-extension-create](https://www.npmjs.com/package/@sassoftware/vi-solution-extension-create) and [@sassoftware/vi-solution-extension-angular-schematics](https://www.npmjs.com/package/@sassoftware/vi-solution-extension-angular-schematics).

# Setup

Rename `.env.example` to `.env` and populate it with your server address and login credentials.

Finally, run `npm ci` to install the example project's dependencies.

### Development

Run `npm run watch` to watch for new builds and automatically upload them to the server.

### Build

Vite writes the desktop bundle to `dist/elements/main.js`. Run `npm run build` to build the project.

### Testing

Run `npm test` for the component tests with Vitest, or `npm test -- --coverage` for a V8 coverage report.
