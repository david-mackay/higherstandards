# Higher Standards Software Design

Marketing site for the Higher Standards software design studio.

## Pages

| Path | Description |
|------|-------------|
| `/` | Studio home |
| `/work` | Project index |
| `/work/[slug]` | Individual case studies |
| `/philosophy` | Design philosophy |

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Cloudflare release

The public site uses a static Next.js export and the higher-standards-studio Worker. Use Node 24 and npm ci. Run npm run lint and npm run build:cloudflare. The postbuild check asserts the public page list, screenshots and navigation. The Worker handles canonical redirects, the release endpoint, and the ASSETS binding. It never needs a runtime Next.js server. The ordinary npm run build remains available for fallback previews.

GitHub Actions checks pushes and pull requests. Cloudflare Workers Builds publishes the production site directly from `main` in `david-mackay/higherstandards`. Keep the repository root as the build directory. Only the existing `higher-standards-studio` Worker needs edit access. No Cloudflare credential is required in GitHub.

- Build with `npm run lint && npm run build:cloudflare`.
- Deploy with `node cloudflare/deploy.mjs`. The script checks the branch and checkout, uploads the assets and Worker, then checks the live revision, six HTML routes and apex redirect.
- Compare the [public revision](https://www.higher-standards.com/.well-known/studio-release.json) with the expected Git commit. A failed check after upload can mean the new version is already live. Inspect the active Worker version before retrying or rolling back.

For a regression, restore the previous verified version in Workers Deployments, then revert the offending change on `main`. The deployment script leaves DNS and Worker routes untouched.
