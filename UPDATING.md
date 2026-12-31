# Updating the upstream version

This package wraps [n8n](https://github.com/n8n-io/n8n) using the prebuilt multi-arch image upstream publishes to Docker Hub as `n8nio/n8n`.

## Determining the upstream version

n8n publishes frequently and tags **pre-releases** on both GitHub and Docker Hub. Use the release GitHub marks as **Latest** as a candidate, then confirm it against Docker Hub's `stable` tag:

```sh
# Candidate release tag (e.g. "n8n@2.26.4"); strip the "n8n@" prefix.
gh release view -R n8n-io/n8n --json tagName -q .tagName
```

Confirm that the numbered tag and `stable` resolve to the same multi-arch index digest on Docker Hub:

```sh
V=2.26.4   # the version from above, without the "n8n@" prefix
for t in stable "$V"; do
  echo -n "$t -> "
  curl -fsS "https://hub.docker.com/v2/repositories/n8nio/n8n/tags/$t" | jq -er '.digest'
done
```

Pin only when the digests match and the index contains both `linux/amd64` and `linux/arm64`.

## Applying the bump

1. In `startos/manifest/index.ts`, set `images.n8n.source.dockerTag` to `n8nio/n8n:<new version>@<index digest>`, keeping the `sha256:` prefix. Before moving the pin, check the system and bundled Node CA stores on both platforms against the requirement at the pin.
2. Update `version` (`<new version>:0`) in `startos/versions/current.ts`.
3. Read the upstream release notes for new, renamed, or removed environment variables — n8n's runtime config is passed entirely through env vars in `startos/main.ts`. If a managed setting changed names or defaults, update `main.ts` to match.
