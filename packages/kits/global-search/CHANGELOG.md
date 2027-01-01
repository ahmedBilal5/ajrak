# @ajrak/global-search

## 0.10.0

### Minor Changes

- d8bc5ab: Fabric is now Ajrak. The packages moved from `@fabric-kit/*` to `@ajrak/*`, and every `Fabric` name is now `Ajrak`: `FabricButton` is `AjrakButton`, `createFabricTheme` is `createAjrakTheme`, and CSS classes and variables that started with `Fabric` or `--fabric-` start with `Ajrak` and `--ajrak-`. The saved light/dark choice moved from `fabric-theme-mode` to `ajrak-theme-mode`. Nothing else changed. See "Moving from Fabric" on the installation page for the commands.

### Patch Changes

- Updated dependencies [9da10ab]
- Updated dependencies [d8bc5ab]
  - @ajrak/components@0.10.0
  - @ajrak/datagrid@0.10.0
  - @ajrak/design-tokens@0.10.0
  - @ajrak/icons@0.10.0
  - @ajrak/primitives@0.10.0
  - @ajrak/theme@0.10.0

## 0.9.0

### Minor Changes

- 7ee9123: A new look for the app shell, global search and notification drawer. Props are unchanged.

  - `FabricTopBar`: no shadow, a compact title, 36px icon buttons, a count badge in the primary color, and a divider before the user menu. Search is centered between the title and the actions.
  - `FabricSidebar`: the header is as tall as the top bar, so their borders line up. Rows are 36px, the selected row's label is semibold, and other rows take the hover color. The "Close menu" button and the filled "Open menu" button are now one icon button, labeled "Collapse sidebar" or "Expand sidebar", with a tooltip.
  - `FabricGlobalSearch`: a filled 36px field with a focus ring. The results panel is tighter: small group headings, rounded 36px rows, and "View all results" in a footer.
  - `FabricNotificationDrawer`: the header shows the unread count, its buttons are real buttons with labels and tooltips, and the close button shows at every width. Each row puts the time beside the sender, and unread rows are tinted with a dot in the primary color. The list is a `ul` of `li` items.

### Patch Changes

- Updated dependencies [5612ab8]
  - @fabric-kit/design-tokens@0.9.0
  - @fabric-kit/theme@0.9.0
  - @fabric-kit/datagrid@0.9.0
  - @fabric-kit/components@0.9.0
  - @fabric-kit/primitives@0.9.0
  - @fabric-kit/icons@0.9.0

## 0.8.0

### Patch Changes

- Updated dependencies [2240e60]
  - @fabric-kit/design-tokens@0.8.0
  - @fabric-kit/theme@0.8.0
  - @fabric-kit/datagrid@0.8.0
  - @fabric-kit/components@0.8.0
  - @fabric-kit/primitives@0.8.0
  - @fabric-kit/icons@0.8.0

## 0.7.1

### Patch Changes

- @fabric-kit/components@0.7.1
- @fabric-kit/datagrid@0.7.1
- @fabric-kit/design-tokens@0.7.1
- @fabric-kit/icons@0.7.1
- @fabric-kit/primitives@0.7.1
- @fabric-kit/theme@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [a4f68a2]
  - @fabric-kit/design-tokens@0.7.0
  - @fabric-kit/theme@0.7.0
  - @fabric-kit/datagrid@0.7.0
  - @fabric-kit/components@0.7.0
  - @fabric-kit/primitives@0.7.0
  - @fabric-kit/icons@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [9c0a328]
  - @fabric-kit/theme@0.6.1
  - @fabric-kit/components@0.6.1
  - @fabric-kit/datagrid@0.6.1
  - @fabric-kit/design-tokens@0.6.1
  - @fabric-kit/icons@0.6.1
  - @fabric-kit/primitives@0.6.1

## 0.6.0

### Patch Changes

- 18ca0de: Corners follow the theme's `shape.borderRadius`. With the default base of 4px they look the same as before.
- Updated dependencies [18ca0de]
- Updated dependencies [18ca0de]
  - @fabric-kit/components@0.6.0
  - @fabric-kit/datagrid@0.6.0
  - @fabric-kit/theme@0.6.0
  - @fabric-kit/primitives@0.6.0
  - @fabric-kit/design-tokens@0.6.0
  - @fabric-kit/icons@0.6.0

## 0.5.0

### Patch Changes

- Updated dependencies [7c04dc4]
- Updated dependencies [5f80a08]
- Updated dependencies [41b506b]
  - @fabric-kit/design-tokens@0.5.0
  - @fabric-kit/theme@0.5.0
  - @fabric-kit/primitives@0.5.0
  - @fabric-kit/components@0.5.0
  - @fabric-kit/datagrid@0.5.0
  - @fabric-kit/icons@0.5.0

## 0.4.0

### Patch Changes

- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
- Updated dependencies [fb85265]
- Updated dependencies [ad1121b]
- Updated dependencies [ad1121b]
- Updated dependencies [fb85265]
- Updated dependencies [ad1121b]
- Updated dependencies [ad1121b]
- Updated dependencies [3f2dfa6]
- Updated dependencies [3f2dfa6]
- Updated dependencies [2bc2914]
- Updated dependencies [2bc2914]
  - @fabric-kit/components@0.4.0
  - @fabric-kit/datagrid@0.4.0
  - @fabric-kit/primitives@0.4.0
  - @fabric-kit/design-tokens@0.4.0
  - @fabric-kit/icons@0.4.0
  - @fabric-kit/theme@0.4.0

## 0.3.0

### Patch Changes

- Updated dependencies [5e2aad5]
- Updated dependencies [5e2aad5]
- Updated dependencies [8c68853]
- Updated dependencies [87c124f]
- Updated dependencies [086ab1f]
- Updated dependencies [086ab1f]
- Updated dependencies [086ab1f]
- Updated dependencies [4cf7cd8]
- Updated dependencies [4cf7cd8]
- Updated dependencies [4cf7cd8]
- Updated dependencies [87c124f]
  - @fabric-kit/components@0.3.0
  - @fabric-kit/theme@0.3.0
  - @fabric-kit/datagrid@0.3.0
  - @fabric-kit/primitives@0.3.0
  - @fabric-kit/design-tokens@0.3.0
  - @fabric-kit/icons@0.3.0

## 0.1.2

### Patch Changes

- 5902222: Published from GitHub Actions with npm trusted publishing, so this and every later version carries a provenance attestation linking it to the commit and workflow that built it.
- Updated dependencies [5902222]
  - @fabric-kit/datagrid@0.2.1
  - @fabric-kit/components@0.2.1
  - @fabric-kit/design-tokens@0.2.1
  - @fabric-kit/icons@0.1.1
  - @fabric-kit/primitives@0.1.2
  - @fabric-kit/theme@0.2.1

## 0.1.1

### Patch Changes

- Updated dependencies [297ae9c]
- Updated dependencies [f74032f]
- Updated dependencies [f74032f]
- Updated dependencies [f74032f]
- Updated dependencies [1b36102]
- Updated dependencies [1b36102]
- Updated dependencies [df29424]
- Updated dependencies [213d543]
- Updated dependencies [213d543]
- Updated dependencies [886a6a6]
- Updated dependencies [886a6a6]
- Updated dependencies [cee30e7]
  - @fabric-kit/theme@0.2.0
  - @fabric-kit/components@0.2.0
  - @fabric-kit/datagrid@0.2.0
  - @fabric-kit/design-tokens@0.2.0
  - @fabric-kit/primitives@0.1.1
