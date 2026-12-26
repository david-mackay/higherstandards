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

The GitHub workflow builds and tests each push. To enable publishing from protected main, configure a Workers Scripts edit token scoped to this Cloudflare account as the repository secret CLOUDFLARE_API_TOKEN, set CLOUDFLARE_ACCOUNT_ID as a repository variable, then set STUDIO_DEPLOY to enabled. Avoid enabling two publishers. The workflow does not change DNS. Check the published Git revision at /.well-known/studio-release.json, verify the apex redirect and the three case studies. Roll back the Worker to the previous version if needed.
