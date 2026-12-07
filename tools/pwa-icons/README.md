# Installed-app icons

`build.js` renders the PNG icons of the installed app (PWA) from `icons/icon.svg`. The web manifest, `manifest.webmanifest`, lists them, and the browser uses them for the installed app on each system: the Start menu and taskbar on Windows, the Dock on macOS, the app launcher on Linux, the home screen on Android, the window title bar and the install dialog. iPhones and iPads use `icons/apple-touch-icon.png` instead.

## Setup

- Node.js 18 or later, with Playwright and its Chromium browser.

## Usage

From the repository root:

```
node tools/pwa-icons/build.js
```

Run it again after changing `icons/icon.svg`, and commit the PNGs it writes.

## What it does

- **`icons/icon-192.png`, `icons/icon-512.png`** (purpose `any`): the icon as drawn, with its rounded corners and a transparent background.
- **`icons/icon-maskable-192.png`, `icons/icon-maskable-512.png`** (purpose `maskable`): the same picture on a full-bleed `#070b16` background, shrunk into the central 80% safe zone, so Windows and Android can crop it to a circle or rounded square without cutting into it.

`icons/favicon-32.png` and `icons/apple-touch-icon.png` are not made by this script.
