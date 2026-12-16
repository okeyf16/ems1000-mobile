# 🔧 Set up the EMS-1000 test build + crash reporting

> ⏱️ ~45 min the first time (most of it waiting for the cloud build) · Do this once, on your Windows PC
> **Why:** Expo Go can't do Microsoft sign-in or push alerts. The test build is our own "EMS-1000" app with those abilities built in. Crash reports go to Sentry.

```mermaid
flowchart LR
  A["1 · Accounts<br/>Expo + Sentry"] --> B["2 · Link project<br/>eas init"] --> C["3 · Store Sentry key<br/>eas env:set"] --> D["4 · Cloud build<br/>eas build"] --> E["5 · Install APK<br/>on phone"] --> F["6 · Run + test crash"]
```

All commands run in **PowerShell**, inside your `ems1000-mobile` folder, on the latest `main`:

```powershell
cd $HOME\Documents\ems1000-mobile
git checkout main
git pull
npm install
```

---

## 1 · Create the two accounts (free)

| Account | Steps | Note down |
|---|---|---|
| **Expo** | [expo.dev/signup](https://expo.dev/signup) | Your **username** |
| **Sentry** | [sentry.io/signup](https://sentry.io/signup/) → when asked for an organisation name, use **octurion** → **Create Project** → platform **React Native** → name **ems1000-mobile** | The **DSN**: Project → Settings → **Client Keys (DSN)**, a link starting `https://…ingest…sentry.io/…` |

> If Sentry gives your organisation a different short name (the "slug" in its web address), tell Claude, because `app.json` must match it.

## 2 · Link the repo to your Expo account

```powershell
npx eas-cli@latest login     # your Expo username + password
npx eas-cli@latest init      # answer Yes to create the project "ems1000"
```

`init` prints a **project ID** (looks like `a1b2c3d4-…`) and writes it into `app.json`.
👉 **Send that ID to Claude**, then undo the local change so the proper version arrives through a pull request:

```powershell
git restore app.json
```

## 3 · Store the Sentry key with Expo

The DSN only allows *sending* reports, so it's safe to store as plain text:

```powershell
npx eas-cli@latest env:set --name EXPO_PUBLIC_SENTRY_DSN --value "PASTE-YOUR-DSN" --visibility plaintext --environment development --environment preview --environment production
```

Then copy it to your PC for local runs (creates a git-ignored `.env.local`):

```powershell
npx eas-cli@latest env:pull --environment development
```

*(Optional, later)* For readable crash locations, also store a Sentry **auth token** (Sentry → Settings → Auth Tokens → organisation token) as a secret:
`npx eas-cli@latest env:set --name SENTRY_AUTH_TOKEN --value "…" --visibility secret --environment development --environment preview --environment production`.
Without it, builds still work; crash reports just point at less readable code locations.

## 4 · Build the test app in the cloud

**After** Claude's PR with your project ID is merged and you've run `git pull`:

```powershell
npx eas-cli@latest build --profile development --platform android
```

- "Generate a new Android Keystore?" → **Yes**. Expo stores this signing key for you; don't lose your Expo login.
- The build queues on Expo's servers. On the free plan it can take 10–30+ min. You can close PowerShell; progress is also at [expo.dev](https://expo.dev) → your project → Builds.

## 5 · Install it on your phone

1. When the build finishes, open its page on your **phone** (QR code in PowerShell, or expo.dev → Builds) → **Install**.
2. Android will ask to allow installs from your browser → **Allow** (only for this).
3. You now have an app called **EMS-1000** next to Expo Go.

## 6 · Run it and prove crash reporting works

```powershell
npx expo start
```

- Open **EMS-1000** on the phone. It finds your PC on the same Wi-Fi (or scan the QR code with the phone camera).
- Sign in → **Settings → Diagnostics**. It should say **Crash reporting: ✅ on**.
- Tap **Send test error to Sentry** → open [sentry.io](https://sentry.io) → **Issues**. "EMS-1000 test error from Settings" should appear within a minute. ✅ That ticks the pilot checklist item *"A test crash appears in Sentry"*.

> **Expo Go still works** for quick looks: `npx expo start --go`. Crash reporting and (later) sign-in only work in the EMS-1000 test app.

### When do I need a new cloud build?

| Change | New build? |
|---|---|
| Screens, colours, logic (JavaScript) | ❌ No. Just `git pull` + `npx expo start` |
| A new library with phone-side code, or app name/icon/ID | ✅ Yes: repeat step 4. Claude's PR will say so |

## ⚠️ Common traps

- **"Crash reporting: ⏸ off"** → `.env.local` is missing or empty. Redo the `env:pull` step, then restart `npx expo start`.
- **App can't find the PC** → same Wi-Fi? Allow Node.js through Windows Firewall (private networks), or use `npx expo start --tunnel`.
- **PowerShell "not digitally signed"** → `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` (once).

## 📖 Go deeper

- [Expo: development builds](https://docs.expo.dev/develop/development-builds/introduction/)
- [EAS environment variables](https://docs.expo.dev/eas/environment-variables/)
- [Sentry for Expo](https://docs.sentry.io/platforms/react-native/guides/expo/)
