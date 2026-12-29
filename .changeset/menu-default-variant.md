---
"@fabric-kit/components": minor
"@fabric-kit/layout": patch
---

`FabricMenu` looks like an ordinary menu by default: 36px rows, regular-weight labels, a 24px icon slot and a 180px minimum width. The previous look, with 40px rows, semi-bold labels and a 32px icon slot for app icons, is now the `appMenu` prop, which the top bar's app switcher uses. To keep the old look on another menu, pass `appMenu`.
