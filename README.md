# EMS-1000 Mobile App

📱 The Android app (Expo / React Native) for monitoring and controlling EMS-1000 generator units.
It talks to the EMS-1000 staging API, which relays commands to devices through Azure IoT Hub.

> **Status:** Pilot · P0. App skeleton in place: all 5 screens with **sample data**; no real sign-in, API calls or commands yet (P1–P2).
> **Pilot users:** internal team only (Okey, Paul, Emeka).

## What the pilot app does

| | Feature |
|---|---|
| 🔐 | Sign in with your Microsoft (Entra) work account |
| 📋 | See the generators linked to you |
| 📊 | Live state: voltage, current, frequency, fuel, oil, temperature, starter battery, signal |
| ▶️ ⏹️ | Start / Stop with a confirmation step; Reset fault |
| 🔔 | Push alerts for critical faults, with per-alert on/off |
| 📈 | 24-hour chart |
| 📶 | Last-known state + "offline" badge when data is stale |

## Where to start

| If you want to… | Read |
|---|---|
| Understand the plan, phases and milestones | [docs/plan/mobile-app-plan.md](docs/plan/mobile-app-plan.md) |
| See how the whole system fits together | [docs/learning/L1-how-the-system-fits.md](docs/learning/L1-how-the-system-fits.md) |
| Know what the app sends to and gets from the API | [docs/api/pilot-api-contract.md](docs/api/pilot-api-contract.md) |
| See why things were decided | [docs/decisions/README.md](docs/decisions/README.md) |
| See the screens (light & dark) | [docs/design/README.md](docs/design/README.md) |
| Learn the Git workflow used here | [docs/learning/L7-git-workflow.md](docs/learning/L7-git-workflow.md) |

## Run it (skeleton)

You need [Node.js](https://nodejs.org/) 22 LTS or newer on your computer, or a GitHub Codespace, which already has it.

```bash
npm install          # first time only: downloads the libraries
npx expo start       # starts the dev server and shows a QR code
```

- **On your Android phone:** install **Expo Go** from the Play Store, then scan the QR code. Phone and computer must be on the same Wi-Fi (in a Codespace, use `npx expo start --tunnel`).
- **In a browser:** press `w` in the terminal. Good for a quick look; the phone is the real test.
- **Our own test build (EMS-1000 app)** replaces Expo Go for real testing, because Microsoft sign-in, push alerts and crash reporting don't work in Expo Go. One-time setup: [docs/setup/test-build.md](docs/setup/test-build.md). After that, `npx expo start` opens in the EMS-1000 app; `npx expo start --go` still uses Expo Go.

**Checks.** GitHub runs these automatically on every pull request (`.github/workflows/ci.yml`). Run them yourself with:

```bash
npm run check        # all three below, in order
npm run typecheck    # TypeScript strict
npm run lint         # code style rules
npm test             # tests, run as Android (src/**/__tests__/), incl. a whole-app smoke test
```

CI also checks the app still bundles for Android.

### Where things are

| You want to… | Look in |
|---|---|
| Change a screen | `src/app/` (one file per screen) |
| Change colours (light & dark) | `src/theme/colors.ts` |
| Appearance setting (System / Light / Dark) | `src/theme/theme-preference.tsx` |
| See the API data shapes | `src/api/types.ts` (mirrors the [API contract](docs/api/pilot-api-contract.md)) |
| Change the sample data | `src/mocks/devices.ts` |
| Start/Stop/Reset button rules (and their tests) | `src/lib/command-rules.ts` · `src/lib/__tests__/` |
| App name, ID, icons, plugins | `app.json` |
| Cloud build types (development / preview / production) | `eas.json` |
| Crash reporting (Sentry) | `src/lib/sentry.ts` · Settings → Diagnostics |

`AGENTS.md` holds Expo's own notes for AI coding tools (from the Expo template).

## Related repos

| Repo | Role |
|---|---|
| [`ems1000-staging`](https://github.com/okeyf16/ems1000-staging) | Azure infrastructure (Terraform) + API + Functions — backend changes for this app go here |
| [`ems1000-device-sim`](https://github.com/okeyf16/ems1000-device-sim) | Python virtual device (`ems-sim-01`) used to test the app |
| [`iotgenmobile`](https://github.com/okeyf16/iotgenmobile) | Old Kivy prototype — reference only, retired at pilot end |

## How we work (short version)

1. Work on a branch → open a pull request → automated checks pass → merge to `main`.
2. Every feature is built as a thin slice that works end to end (phone → API → simulator).
3. Docs are updated in the same pull request as the code they describe.

Details: [L7 — Git workflow](docs/learning/L7-git-workflow.md).
