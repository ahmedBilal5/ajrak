---
"@fabric-kit/layout": minor
"@fabric-kit/global-search": minor
---

A new look for the app shell, global search and notification drawer. Props are unchanged.

- `FabricTopBar`: no shadow, a compact title, 36px icon buttons, a count badge in the primary color, and a divider before the user menu. Search is centered between the title and the actions.
- `FabricSidebar`: the header is as tall as the top bar, so their borders line up. Rows are 36px, the selected row's label is semibold, and other rows take the hover color. The "Close menu" button and the filled "Open menu" button are now one icon button, labeled "Collapse sidebar" or "Expand sidebar", with a tooltip.
- `FabricGlobalSearch`: a filled 36px field with a focus ring. The results panel is tighter: small group headings, rounded 36px rows, and "View all results" in a footer.
- `FabricNotificationDrawer`: the header shows the unread count, its buttons are real buttons with labels and tooltips, and the close button shows at every width. Each row puts the time beside the sender, and unread rows are tinted with a dot in the primary color. The list is a `ul` of `li` items.
