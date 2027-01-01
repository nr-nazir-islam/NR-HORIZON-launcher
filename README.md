# NR HORIZON — Official Game Website

Official landing page and Android APK download page for **NR HORIZON** by NR Gaming Studio.

## Deploy to Vercel

1. Open https://vercel.com/new and sign in with GitHub.
2. Import `nr-nazir-islam/NR-HORIZON-launcher`.
3. Keep **Framework Preset: Other**.
4. Set **Build Command** to empty and **Output Directory** to `.`.
5. Click **Deploy**.

The site is a static HTML project; no build step or environment variables are required. Every push to the connected branch will trigger a new Vercel deployment.

## Android APK delivery

The website automatically checks the latest public GitHub Release in this repository and displays the APK download link, version, publication date and file size.

The APK binary is published as a GitHub Release asset, not bundled into the Vercel deployment. This keeps the Vercel site lightweight while users can download the APK directly from the website.

The private game repository `nr-nazir-islam/NR-HORIZON` already contains a build workflow configured to publish successful APK builds to this public launcher repository. For that publishing step, add a fine-grained GitHub token as the `NR_LAUNCHER_RELEASE_TOKEN` Actions secret in the private game repository. The token needs **Contents: Read and write** access to `nr-nazir-islam/NR-HORIZON-launcher`.

## Project

- Engine: Godot 3.5.3
- Platform: Android
- Studio: NR Gaming Studio
