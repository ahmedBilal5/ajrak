# @ajrak/hooks

## 0.10.0

### Minor Changes

- d8bc5ab: Fabric is now Ajrak. The packages moved from `@fabric-kit/*` to `@ajrak/*`, and every `Fabric` name is now `Ajrak`: `FabricButton` is `AjrakButton`, `createFabricTheme` is `createAjrakTheme`, and CSS classes and variables that started with `Fabric` or `--fabric-` start with `Ajrak` and `--ajrak-`. The saved light/dark choice moved from `fabric-theme-mode` to `ajrak-theme-mode`. Nothing else changed. See "Moving from Fabric" on the installation page for the commands.

## 0.9.0

## 0.8.0

## 0.7.1

## 0.7.0

## 0.6.1

## 0.6.0

## 0.5.0

## 0.4.0

## 0.3.0

## 0.1.1

### Patch Changes

- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.

## 0.1.0

### Minor Changes

- f74032f: New package: `@fabric-kit/hooks`. React hooks (`useDisclosure`, `useDebounce`, `useDebouncedCallback`, `useHotkeys`, `useClipboard`, `useLocalStorage`, `useRelativeTime`) and `Intl`-based formatting helpers (`formatDate`, `formatRelativeTime`, `formatNumber`, `formatCurrency`, `formatPercent`, `formatFileSize`). Depends only on React.

### Patch Changes

- 1b36102: `formatRelativeTime` and `useRelativeTime` count days by the calendar: 26 hours ago just after midnight now reads "2 days ago", matching the date, instead of "yesterday".
