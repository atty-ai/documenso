# Southern Spark build of the fork

Branch `spark/v2.21.1` = `atty/v2.21.1` + one branding commit. It runs https://sign.southernspark.org
(Railway project `spark-esign`, Atty workspace for now).

- Image: `ghcr.io/atty-ai/documenso:spark-v2.21.1`, built by `.github/workflows/atty-image.yml`
  on push to `spark/**` (tags are `<brand>-<version>`, so the Atty tags do not change).
- Branding commit swaps every string and asset of the Atty patch (20459c2b): name "Southern Spark",
  legal name "Southern Spark Enterprises, LLC", links to https://southernspark.org, bolt icon
  (from https://southernspark.org/favicon.svg), favicons, OG image, logo PNGs.
- Upgrade: rebase this branch on the new `atty/vX.Y.Z`, push, then change the Railway image tag.
- Never push tags to the fork (upstream deploy.yml runs on tags).
