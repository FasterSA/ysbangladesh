# YSB Mobile — Expo React Native app

Expo SDK 58 · Expo Router · React Native 0.88 · TypeScript · lucide-react-native.
Shares tokens, types and demo data with the web app through `../../packages/shared` (keep that folder next to `apps/`).

## Screens
Splash · Onboarding · Login/Register · Role selection · Home feed · Explore · Founder Directory · Startup Directory · Founder Profile · Business Profile · Network · Events · Event detail · Awards · Mentorship · Opportunities · Notifications · My Dashboard · Settings.
Bottom tabs: **Home · Explore · Network · Events · Profile**.

## Run on your phone (fastest)
```bash
cd apps/mobile
npm install
npx expo start
```
Install **Expo Go** from the Play Store / App Store and scan the QR code. Demo login: pick any demo account, or use `nusrat@demo.ysb` with the password `demo1234`.

## Build an installable Android APK
Requires a free Expo account:
```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview      # gives a download link to an .apk
```
For iOS (TestFlight) you need an Apple Developer account: `eas build -p ios --profile production`.

## Single-file web build (whole app in one HTML file)
```bash
npm run build:single        # → dist-single/index.html
```
This opens in any browser. On desktop it shows inside a phone frame. All fonts and icons are inlined.

## Notes
- Demo data only; state is saved with AsyncStorage on the device (`localStorage` on web).
- Confirmations use a cross-platform dialog (`src/lib/dialog.tsx`), because `Alert.alert` does nothing on web.
- Push notifications, payments and real authentication are not connected (prototype).
