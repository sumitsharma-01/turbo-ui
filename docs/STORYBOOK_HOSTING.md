# Storybook Hosting

Turbo UI Storybook can be hosted from the static build output and published to Chromatic for visual review URLs.

## Local Static Build

```bash
npm run build-storybook
```

This creates `storybook-static/`.

## Chromatic

The repo includes `chromatic.config.json` and npm scripts for local and CI usage.

Run locally with a project token:

```bash
CHROMATIC_PROJECT_TOKEN=your_token_here npm run chromatic
```

Publish an already-built static Storybook:

```bash
npm run build-storybook
CHROMATIC_PROJECT_TOKEN=your_token_here npm run chromatic:ci
```

In GitHub Actions, add `CHROMATIC_PROJECT_TOKEN` as a repository secret. The `Chromatic` workflow builds Storybook and publishes `storybook-static/`; Chromatic returns the hosted Storybook URL in the workflow logs and PR check.

## GitHub Pages

The existing `.github/workflows/deploy-storybook.yml` workflow builds `storybook-static/` and deploys it with GitHub Pages. Its deployment job exposes the live URL as `steps.deployment.outputs.page_url`.
