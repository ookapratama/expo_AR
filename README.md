# animalAR

An [Expo Router](https://docs.expo.dev/router/introduction) (React Native) app for **Kebun Binatang Bonto Marannu**. Visitors browse animal info by category/classification and view animals in AR by pointing the camera at a marker.

The mobile app does not render AR natively — it embeds a separate marker-based WebAR page (`webView/`, built with AR.js + A-Frame) inside a `WebView` and passes the selected animal as a query param. See `CLAUDE.md` for the full architecture breakdown and `REFACTOR_PLAN.md` for the staged refactor this codebase is going through (Stage 4 will migrate this WebView flow to native AR via ViroReact).

## Get started

1. Install dependencies (this project uses **yarn**, not npm)

   ```bash
   yarn install
   ```

2. Start the app

   ```bash
   yarn start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

Other commands:

```bash
yarn android   # expo run:android
yarn ios       # expo run:ios
yarn web       # expo start --web
yarn lint      # expo lint
yarn test      # jest --watchAll
```

## AR flow note

The WebAR page (`webView/index.html`) is hosted separately via an ngrok tunnel, centralized in `constants/Config.ts`'s `AR_HOST_URL`. Since it's a dev tunnel, it can go stale — check `CLAUDE.md`'s "Two-part AR system" section if the camera screen fails to load.

## Learn more

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.
