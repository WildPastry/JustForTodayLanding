# OnlyReflectionsLanding
Landing page for OnlyReflections

## Development

* **React** <br>
* **TypeScript** <br>
* **Tailwind** <br>

## Put it live

The site is served by Cloudflare at [onlyreflections.mikeparker.co.nz](https://onlyreflections.mikeparker.co.nz).
Merging doesn't publish anything. To publish what is on `main`:

1. Open **Actions**, choose **Deploy**, then **Run workflow**.
2. It lints, builds, publishes, then checks each page is serving the new build.

To go back, find the version you want and roll back to it. In this folder, on a computer signed in with
`npx wrangler login`:

```sh
npx wrangler deployments list
npx wrangler rollback <version-id>
```

The action's key lives in the repository's **production** environment, which only `main` may use. It needs two
secrets: `CLOUDFLARE_ACCOUNT_ID`, and `CLOUDFLARE_API_TOKEN`, an account-owned token with the **Editor** role on
the `mikeparker-onlyreflections` Worker and nothing else.
