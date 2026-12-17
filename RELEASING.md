# Releasing

Publishing to npm is done by the maintainer from their own machine.

1. Sign in: `npm login`
2. Create the free npm organisation **chunkicons** at https://www.npmjs.com/org/create (needed for the `@chunkicons/*` names).
3. Build and test:
   ```sh
   npm ci
   npm run build
   npm test
   ```
4. Publish the core first, then the framework packages:
   ```sh
   npm publish -w packages/core
   npm publish -w packages/react --access public
   npm publish -w packages/vue --access public
   npm publish -w packages/svelte --access public
   ```
5. For a new version, bump `version` in all four `packages/*/package.json` files (and the `chunkicons` dependency range if the major or minor changes), then repeat steps 3 and 4.
