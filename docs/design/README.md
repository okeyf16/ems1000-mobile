# 🎨 Design

| Folder | What's in it |
|---|---|
| [`skeleton/`](skeleton/) | Screenshots of the **P0 app skeleton** (sample data), light and dark. Captured 2026-12-16 |
| `mockups/` *(coming in PR #6)* | Clickable mockups of the pilot screens + approved screenshots |

> Screenshots come from the app's **web preview** at phone size (390 × 844). On Android the tab bar sits at the **bottom**; in the web preview it floats at the top.

## Skeleton screens (P0)

Theme: **Settings → Appearance** → System (follows the phone), Light or Dark. The choice is saved on the phone.

| Screen | ☀️ Light | 🌙 Dark |
|---|---|---|
| **Sign in** | <img src="skeleton/light/1-sign-in.png" width="220"> | <img src="skeleton/dark/1-sign-in.png" width="220"> |
| **My generators**: Running, Fault and Offline samples | <img src="skeleton/light/2-my-generators.png" width="220"> | <img src="skeleton/dark/2-my-generators.png" width="220"> |
| **Generator: Fault**: lockout banner, oil critical, *Reset fault* | <img src="skeleton/light/3-generator-fault.png" width="220"> | <img src="skeleton/dark/3-generator-fault.png" width="220"> |
| **Generator: Running**: *Stop* | <img src="skeleton/light/4-generator-running.png" width="220"> | <img src="skeleton/dark/4-generator-running.png" width="220"> |
| **Generator: Offline**: Start greyed out | <img src="skeleton/light/5-generator-offline.png" width="220"> | <img src="skeleton/dark/5-generator-offline.png" width="220"> |
| **Alerts** | <img src="skeleton/light/6-alerts.png" width="220"> | <img src="skeleton/dark/6-alerts.png" width="220"> |
| **Settings**: Appearance, alert toggles, sign out | <img src="skeleton/light/7-settings.png" width="220"> | <img src="skeleton/dark/7-settings.png" width="220"> |

## Design rules (from the plan)

- Status is shown with **colour + symbol + word**, never colour alone (● Running, ⚠ Fault, ✕ Offline).
- Large touch targets; readable in sunlight; works on small, cheap Android screens.
- 🚧 yellow banners mark anything that is still a placeholder.
