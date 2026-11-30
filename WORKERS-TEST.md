# Workers test deployment

This branch targets only the independent `james-nest-ssr-preview-test` Worker and its isolated D1 database. It does not configure or replace the `jamespig.com` Pages deployment. The Worker URL is public and is configured with noindex; do not use it for private drafts.

```sh
npm ci
npm run build:workers
npx wrangler dev --local
npx wrangler deploy --dry-run
```

The build creates static blog pages and dynamic Worker routes. `/worker-ssr-check/` verifies request-time SSR, the `/api/worker-check` server route and a Nuxt Content query. This test branch's content source remains Markdown in Git; Nuxt Content may synchronize its generated content into the bound D1 database. Never point a different build version, preview branch, or production site at this test database: content synchronization can modify its tables. Isolate each environment and test content updates and rollback before enabling preview builds or migrating the production domain.

A manual deployment (`npx wrangler deploy`) publishes this branch to the public test Worker. For Workers Builds, configure the build command `npm run build:workers` and deploy command `npx wrangler deploy`; point the production branch setting at this dedicated test branch, not `main`. Keep branch previews disabled until separate preview bindings are provisioned. Authentication, Git repository access, and a suitable build token are required.

Workers Builds listens for commits pushed after the Git connection is created. After changing the build configuration, push a new test-branch commit and inspect the resulting build and deployed version; a previously successful manual deployment does not verify the Git integration.
