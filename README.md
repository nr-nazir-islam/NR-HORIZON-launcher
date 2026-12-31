# NR Gaming Studio — NR-HORIZON Website

Official landing page and Android APK download page for NR-HORIZON.

## Deployment

This repository uses **GitHub Pages** (not Firebase Hosting).

1. GitHub Actions runs automatically after every push to `main`.
2. The workflow configures GitHub Pages, validates `index.html`, and deploys the site.
3. The deployed URL is available under **Settings → Pages** and in the successful workflow's deployment environment.

## Android APK downloads

The website checks the latest published release in:

https://github.com/nr-nazir-islam/NR-HORIZON/releases/latest

The NR-HORIZON Android CI workflow publishes successful builds from pushes to `main` as prereleases, so the website can show the latest APK automatically. Version tags (`v*`) publish normal releases.

A build artifact in GitHub Actions is not the same as a public release asset. The website links to a downloadable APK only after a release containing `NR-HORIZON.apk` is published.

## Project status

NR-HORIZON is an independent game project built with Godot 3.5.3. Check the release notes before installing a build.
