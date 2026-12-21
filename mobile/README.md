# Salah and Quran Stars: phone apps

The apps are the same web app, packed for Android and iPhone.

## Android (free)
1. GitHub → this repo → **Actions** → **Build Android app** → **Run workflow**.
2. When it turns green, open the run and download **SalahQuranStars-android-apk** (a zip with `app-debug.apk`).
3. Send the `.apk` to parents (WhatsApp). Tap it, allow "install from this source", install.

## iPhone / iPad
Apple needs a paid Apple Developer account ($99/year) to install on other people's phones.
The **Build iPhone app (check)** workflow only proves the iPhone project builds.
To publish: open the generated `ios/App` project in Xcode on a Mac with your Apple account, set the Team, then Product → Archive → upload to TestFlight/App Store.

## Updating
The app contains a copy of the website. After the website changes, run the build again and share the new file.
