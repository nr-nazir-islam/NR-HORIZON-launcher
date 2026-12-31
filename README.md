# NR Gaming Studio — NR-HORIZON Website

Official landing page for NR-HORIZON by NR Gaming Studio.

## Features
- Responsive, dark racing-inspired landing page.
- Project overview and studio branding.
- Links to the main game repository, Actions and releases.
- Automatically checks the latest GitHub Release for an APK asset and displays a download link when available.
- GitHub Pages deployment workflow.

## Deploy with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Push to `main` or manually run **Deploy NR Gaming Studio Website** from the Actions tab.
4. GitHub Pages will publish the site at the URL shown in the workflow deployment environment.

## APK download source
The website checks:
https://github.com/nr-nazir-islam/NR-HORIZON/releases/latest

It only enables direct APK download when the latest published release contains an `.apk` asset. Otherwise it links to the releases page.

## Important
The website does not claim the game is fully released. Availability and features are described as work in progress. Before distributing the game, verify that all included game assets are original or properly licensed.
