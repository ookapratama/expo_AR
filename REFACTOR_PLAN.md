# animalAR — Refactor Plan

Single source of truth for the refactor. Work top to bottom; check items off as they land. Each stage assumes the previous stage is merged and the app still builds/runs.

## Decisions locked

| # | Decision | Resolution |
|---|---|---|
| D1 | When to migrate AR off WebView? | **Last stage** (Stage 4). Everything else lands on the current WebView/AR.js architecture first, so the migration has a clean, already-refactored baseline to migrate *from* and to diff against if something breaks. |
| D2 | Dark mode: finish or delete? | **Finish it.** Wire `Colors.ts` + `ThemedView`/`ThemedText` consistently across every screen; the app currently half-supports it (root layout respects `useColorScheme()`, nested layout hardcodes `DefaultTheme`) — that gets resolved in Stage 3. |
| D3 | Which AR library to migrate to? | **ViroReact** (`@reactvision/react-viro`) — already installed, actively maintained (Morrow Digital / ReactVision, 2025–2026), MIT, native ARKit/ARCore bridge, built-in marker/image tracking, reads `.glb` directly so existing 3D assets carry over. |

**Dependency consequence of D3:** `@viro-community/react-viro` (superseded package name) and the never-wired `@react-three/fiber`, `@react-three/drei`, `expo-three`, `react-native-fast-image` are pruned in Stage 1 — none of them depend on the migration timing, they're dead weight regardless of when Stage 4 happens.

---

## Stage 0 — Safety net

Do first, independent of every other stage. Low risk, ~30 min.

- [x] Remove `my-upload-key.keystore` from git tracking (`git rm --cached`), add `*.keystore` to `.gitignore`, rotate the signing key via Play Console if the repo has ever been shared/public. *(untracked from git; still present in history at `3d27c3d` — key rotation still pending, not something git can fix)*
- [x] Fix dead search state: `byCategory/[category].tsx` and `byClassification/[classification].tsx` have a `searchValue` state wired to a `TextInput` that is never applied to the `.filter()` — chain a `.filter(item => item.title.toLowerCase().includes(searchValue.toLowerCase()))` onto the existing filter in both files.
- [x] Confirm the app builds and runs (`yarn start`) as a baseline before any refactor commit. *(verified via `npx tsc --noEmit` + `yarn lint`, 0 new errors)*

---

## Stage 1 — Clean code

Mechanical, low-risk, high-volume. Batch across the whole repo in one pass rather than file-by-file.

**Naming**
- [x] Rename `AnimalIMages` → `AnimalImages` in `constants/Images.ts` and every consumer (`byCategory/[category].tsx`, `byClassification/[classification].tsx`, `details/[id].tsx`).
- [x] Rename `stackScreen` → `ScreenLayout` (PascalCase) in `app/(screen)/_layout.tsx`.
- [x] Pick one interface-naming convention and apply repo-wide: dropped the Hungarian `I` prefix (`ICard`, `IBulletCategory`, `IData` → `CardProps`, `BulletCategoryProps`, `AnimalData`) to match `ThemedTextProps`.
- [x] Rename the unexplained `titlex` param in `details/[id].tsx` (received from `Card.tsx`'s `params: { titlex: title }`, never read) — deleted from both ends.

**Types**
- [x] Type `url` prop as `ImageSourcePropType` (from `react-native`) in `components/Card.tsx` and `components/BulletCategory.tsx` — currently typed as `undefined`, a de-facto `any`.
- [x] Add generic types to `useLocalSearchParams()` calls in `byCategory/[category].tsx` and `byClassification/[classification].tsx` (currently untyped, `category`/`classification` flow through as implicit `string | string[] | undefined`).
- [x] Fix `IData`/`AnimalData` interface: `title` should be `string` only (not `string | number` — no entry in `AnimalImages` uses a number).

**Dead code removal**
- [x] Delete `webView/main.js` (confirmed unused prototype, references undefined global `THREEx`).
- [x] Remove commented-out `useColorScheme` import in `app/(screen)/_layout.tsx` — superseded by the real fix in Stage 3.
- [x] Remove commented-out old `.find()` line in `details/[id].tsx` (`// const data = await AnimalIMages.find(...)`).
- [x] Remove the empty, prop-less `<ThemedText numberOfLines={1}></ThemedText>` in `details/[id].tsx`.
- [x] Remove empty `StyleSheet.create({})` blocks in `Card.tsx`, `byCategory/[category].tsx`, `byClassification/[classification].tsx`.
- [x] Remove unused imports: `Stack` and `ParallaxScrollView` in `[category].tsx`/`[classification].tsx`; `Link` in `BulletCategory.tsx`; `useThemeColor` in `Card.tsx`; `FastImage` in `CarouselItems.tsx` (imported, never used — plain `Image` used instead).
- [x] Strip leftover `console.log`s: `camera/[id].tsx` (`idx`, `onMessage` handler), `webView/index.html`'s 100ms marker-tracking interval.

**Dependency pruning (D3 consequence — safe now, unrelated to migration timing)**
- [x] `yarn remove @viro-community/react-viro @react-three/fiber @react-three/drei expo-three react-native-fast-image` — also removed orphaned `three` (only consumer was the now-deleted `webView/main.js`; confirmed not a peer dep of `@reactvision/react-viro`).
- [x] Confirm `yarn install` + `yarn start` still work after pruning. *(verified via `npx tsc --noEmit` + `yarn lint`)*

---

## Stage 2 — Efficiency

Two tiers — fix real bugs now, defer speculative optimization.

**Fix now (these are correctness issues wearing a performance costume):**
- [x] `details/[id].tsx`: replace `useState<IData[]>([]) + useEffect + .filter()` with a single derived value: `const data = useMemo(() => AnimalImages.find(item => String(item.id) === id) ?? null, [id])`, typed `AnimalData | null`. Removes a spurious empty→populated render and models the "single record" shape correctly instead of an array of 0–1 items.
- [x] Swap `.filter()` → `.find()` anywhere only one record is needed (same file, same fix as above covers this).

**Defer until the catalog actually grows past ~50–100 animals or jank is observed (don't gold-plate now):**
- `React.memo` on `Card`/`BulletCategory`/`CarouselItems`.
- `FlatList`/virtualization for the category grid (currently `ScrollView` + `.map()`).
- Lazy-loading / dynamic `require()` for animal images instead of all-eager module-scope `require()`.

---

## Stage 3 — Maintainability (includes D2: finish dark mode)

The structural payoff stage — do this last before the AR migration so Stage 4 lands on the most stable, most representative version of the app.

**Dark mode (D2)**
- [x] In `app/(screen)/_layout.tsx`: un-comment and actually use `useColorScheme()`, switch `ThemeProvider` between `DarkTheme`/`DefaultTheme` to match root `app/_layout.tsx`'s already-correct behavior.
- [x] Wire `Colors.ts`'s `primary`/`secondary` groups into every place `#FA8F2A` is currently hardcoded as a literal: `app/(screen)/_layout.tsx`, `home.tsx`, `details/[id].tsx`, `Card.tsx`, `CarouselItems.tsx`, `ThemedText.tsx`'s `link` style, the Swiper's `activeDotColor` in `home.tsx`.
- [x] Convert screens still using hardcoded `"white"` backgrounds (`byCategory/[category].tsx`, `byClassification/[classification].tsx`, `details/[id].tsx`) to `ThemedView` so they respect the theme.
- [x] Consolidate to a single `<StatusBar>` instance controlled at the root *(removed the redundant instances in `app/(screen)/_layout.tsx` and kept `details/[id].tsx`'s `style="light"` override, since its image header genuinely needs it)*.
- [ ] Manually verify both light and dark mode on at least: home, category list, detail screen. *(only automated checks done so far — `npx tsc --noEmit` + `yarn lint`, 0 errors — actual on-device/simulator visual confirmation is still outstanding; do this before shipping)*

**Structure / duplication**
- [x] Extract `home.tsx`'s 5 hand-unrolled category `<Link>`/`<BulletCategory>` blocks into a `constants/Categories.ts` array + `.map()`, matching the pattern the classification carousel already uses correctly via `constants/Images.ts`'s `Images` array.
- [x] Collapse `byCategory/[category].tsx` and `byClassification/[classification].tsx` (near-identical, ~65 lines each, differ only in filter field) into one shared `<FilteredAnimalList filterKey="category" | "classification" />` component.
- [x] Centralize the ngrok host URL into `constants/Config.ts`'s `AR_HOST_URL`, imported by `camera/[id].tsx`; `webView/index.html` keeps its own synced copy since it's a standalone static file that can't import the TS constant.
- [x] Update `CLAUDE.md`'s architecture section to reflect all Stage 0–3 changes (pre-migration state) as a checkpoint before Stage 4 rewrites it again.

---

## Stage 4 — Library migration (D1: ViroReact, done last)

The one change large enough to warrant its own branch/PR. Everything above should be merged and stable first.

1. **Spike before committing**: on a throwaway branch, build one animal end-to-end with `ViroARImageMarker` + `Viro3DObject` to confirm marker/image tracking quality is acceptable versus the current AR.js implementation. This is the one real technical unknown — if it fails here, re-open the D1/D3 decision instead of discovering it mid-migration.
2. **Redesign content coupling**: replace the fragile `title`-string matching between `AnimalImages[].title` and `webView/index.html`'s `animalModels` keys with a proper `slug` field on each `AnimalImages` entry, used as the lookup key end-to-end. Fixes the cross-file coupling problem permanently, not just relocates it.
3. **Replace markers**: convert `.patt` marker files (AR.js format) to target images (JPG/PNG) as required by `ViroARImageMarker`.
4. **Set up EAS development build**: ViroReact is a native module — Expo Go no longer works for AR screens. Document this workflow change for anyone else running the project locally.
5. **Delete the WebView stack**: remove `webView/` entirely, remove `react-native-webview`, remove the ngrok dependency and the config constant from Stage 3 (no longer needed).
6. **Migrate incrementally**: get one animal fully working end-to-end in the app (not just the spike branch), verify, then batch-migrate the rest of `AnimalImages` + `webView/public/3d/*.glb` assets (assets themselves are reusable as-is — glTF/glb is native to `Viro3DObject`).
7. **Re-verify Stage 0–3 fixes still hold**: the migration touches `camera/[id].tsx` and navigation into it — confirm dark mode, StatusBar, and the `details → camera` flow still work post-migration.
8. **Final `CLAUDE.md` update**: architecture section now describes ViroReact instead of WebView + AR.js.

---

## Execution order (top to bottom, no skipping ahead)

```
Stage 0 → Stage 1 → Stage 2 → Stage 3 → Stage 4
(safety)  (clean)   (bugs)    (structure   (ViroReact
                               + dark mode)  migration)
```

Rationale for this order: Stages 0–3 all operate on stable, non-migrating code, so they're safe to do incrementally with normal review. Stage 4 is deliberately isolated at the end so the migration has one clean, already-refactored baseline to move — not a moving target of simultaneous cleanup and architecture change.
