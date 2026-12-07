[← Documentation index](README.md) · [Project README](https://github.com/kauemelo01/Solar-System-Explorer#readme) · [Open the app](https://kauemelo01.github.io/Solar-System-Explorer/)

# Privacy

Sol In Motion has no accounts, sign-in or forms, and asks for nothing about you. The published app uses **Google Analytics 4** to count visits and see which features are used, so the project can be improved. This page says what that records and how to stop it.

## What Google Analytics records

On the published site (`kauemelo01.github.io`) the app loads Google's analytics script, which records:

- **Visits:** page views and sessions, with what Google Analytics collects by itself: the browser and operating system, the type of device and screen size, the approximate location (country and city, worked out by Google from the connection) and the site you came from.
- **How the app was opened:** `browser` for a visit in a web browser, `standalone` for the [installed app](interface.md#the-installed-app).
- **Six app events**, with no other detail than the one listed:

| Event | When | Detail |
|---|---|---|
| `hold_still` | A body is held still | which body (for example `earth`) |
| `catalogue_open` | The Catalogue Menu opens | none |
| `catalogue_select` | An object is chosen in the Catalogue Menu | which object (for example `mars`) |
| `yaml_open` | View/Edit YAML opens | none |
| `yaml_apply` | A view is applied in View/Edit YAML | none |
| `app_installed` | The app is installed | none |

It does **not** record what you type (in **Find**, the catalogue filter or View/Edit YAML), the dates you look at, your camera position or your settings. Google Analytics stores cookies (`_ga`, `_ga_…`) in your browser to tell a returning visitor from a new one; they hold a random identifier, not your name or e-mail. The data are processed by Google under [Google's privacy policy](https://policies.google.com/privacy) and shown to the project's author only as totals and charts.

## What stays on your device

- **Your settings** are kept in the browser's local storage ([Saved settings](interface.md#saved-settings)) and are never sent anywhere.
- **The offline copy** of the app, made when the app opens on the published site ([Offline use](interface.md#offline-use)), is kept by the browser and is never sent anywhere.

## How to turn it off

- An ad or tracker blocker, or the browser's tracking protection, stops the analytics script; the app works the same without it.
- Google's [opt-out browser add-on](https://tools.google.com/dlpage/gaoptout) stops Google Analytics on every site.
- A copy of the app run from your own computer (see [Running locally](https://github.com/kauemelo01/Solar-System-Explorer#running-locally)) sends nothing: analytics runs only on the published site.
- Clearing the site's data in the browser removes the cookies, the saved settings and the offline copy.

## Questions

Open an [issue on GitHub](https://github.com/kauemelo01/Solar-System-Explorer/issues).
