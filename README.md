# NR Gaming Studio — NR-HORIZON Website

Official landing page and public Android APK download page for NR-HORIZON.

## Deployment

This repository uses **GitHub Pages**. The GitHub Actions workflow enables Pages, validates `index.html`, and deploys the site after pushes to `main`.

The published URL appears in the successful **Deploy NR Gaming Studio Website** workflow under its deployment environment.

## Public APK publishing

The website reads releases from this public repository:

https://github.com/nr-nazir-islam/NR-HORIZON-launcher/releases

The game source repository is private. To publish each successful Android build here automatically:

1. Create a GitHub fine-grained personal access token with access only to `nr-nazir-islam/NR-HORIZON-launcher` and **Contents: Read and write** permission.
2. In the private `NR-HORIZON` repository, open **Settings → Secrets and variables → Actions → New repository secret**.
3. Name the secret `NR_LAUNCHER_RELEASE_TOKEN` and paste the token as its value.
4. Push to `main` or run the Android workflow. Successful main-branch builds are published as prereleases; `v*` tags publish normal releases.

The launcher detects the latest release asset ending in `.apk` and updates its download link automatically. Without the secret, APK builds still upload as private-repository Actions artifacts, but cannot be published to this public download page.

## Project status

NR-HORIZON is an independent game project built with Godot 3.5.3. Check release notes before installing a build.
