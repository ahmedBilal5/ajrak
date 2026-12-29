# Contributing to Fabric

Thanks for helping. Bug reports, docs fixes, new stories and new components are all welcome.

## Before you start

- Issues labeled [good first issue](https://github.com/ahmedBilal5/fabric/labels/good%20first%20issue) are small and say when they're done. Start there if you're new.
- Comment on the issue before you start, so work isn't done twice. For a new component, kit or anything not on the [roadmap](https://github.com/ahmedBilal5/fabric/issues/42), open an issue first and wait for a yes.
- Typo and docs fixes don't need an issue.
- Fabric won't take paid MUI X features, code that calls a specific backend, or product-specific names (see "Ground rules" below).

## Set up

Requires Node 22 and pnpm 9. Or open the repo in GitHub Codespaces (**Code → Codespaces**) or a VS Code dev container: `.devcontainer/` installs and builds everything, so you can skip to `pnpm storybook`.

```bash
git clone https://github.com/ahmedBilal5/fabric.git
cd fabric
pnpm install
pnpm build          # builds every package (Storybook and the site use the built icons)
pnpm storybook      # stories and component playground at http://localhost:6007
pnpm site:dev       # the landing page and docs site
pnpm admin:dev      # the example admin app
```

## Where things live

```
packages/design-tokens        colors, type, spacing, radii, shadows, motion
packages/theme                the MUI theme and DesignSystemProvider
packages/primitives           layout and text primitives
packages/components           MUI components with Fabric defaults
packages/advanced-components  datagrid, date-picker, tree-view, charts
packages/forms                React Hook Form and Zod bindings, form layout, wizard
packages/kits/*               layout, global-search, chatbot, versioning, canvas-builder
packages/patterns             whole pages: list, detail, form, settings, dashboard
packages/icons                Material Symbols as React components (generated)
packages/hooks                React hooks and Intl formatting helpers
packages/create-app           the starter CLI and its template
apps/site                     the landing page and docs site (dogfoods the packages)
apps/site/content/docs        docs pages, as MDX
apps/admin                    the example admin app
docs/                         the roadmap
```

Each layer may use the layers above it in that list, never below; `icons` and `hooks` can be used by any layer from primitives up. Kits never depend on each other. [CLAUDE.md](CLAUDE.md) has the full rules and the quality bar for components, and the [contribution guidelines](https://ahmedbilal5.github.io/fabric/docs/foundations/contributing/) cover API design, docs and the review checklist.

## Making a change

1. Branch from `main`.
2. Make the change with stories and docs. Stories go in Storybook, the workshop, beside the component or in the package's `docs/` folder. Docs pages go on the site, in `apps/site/content/docs/<section>/<page>.mdx`, with live examples from the stories (`<Example of={…} />`) and a generated props table (`<PropsTable of="FabricX" />`). Check the change in Storybook in light and dark mode and at mobile width.
3. Run the checks:

   ```bash
   pnpm lint
   pnpm typecheck
   pnpm typecheck:stories
   pnpm test
   ```
4. If the change affects how something looks, the `screenshots` job in CI fails and lists the changed images. Check them, then run `pnpm screenshots:accept` and commit `tests/screenshots/__screenshots__` (see [tests/screenshots/README.md](tests/screenshots/README.md)). Don't take screenshots locally: fonts render differently.
5. If the change affects a published package, add a changeset: `pnpm changeset`. Don't edit versions by hand.
6. Open a pull request. A preview of the site, docs, example app and Storybook is built for it and linked in a comment, so reviewers can try the change without checking it out.

## Adding a package

Contributors add the package and a changeset in their pull request, like any other change, and add its name to the `fixed` group in `.changeset/config.json` so it shares the other packages' version. The maintainer then gets it onto npm, because npm only lets a workflow publish a package that already exists:

1. Merge the pull request, then the "Version packages" pull request. CI publishes the existing packages; the new one fails because npm doesn't know it yet.
2. Publish its first version by hand from `main`: `pnpm --filter @fabric-kit/<name> publish --access public`.
3. On npmjs.com, open the package's **Settings → Trusted publisher**, choose GitHub Actions, and enter `ahmedBilal5` / `fabric` / `release.yml`.
4. The connection expires unless CI publishes the package within 2 days, so add the trusted publisher just before a release that includes the package (or add a patch changeset for it).

## Ground rules

- Free dependencies only. Never import `@mui/x-*-pro`, `@mui/x-*-premium` or `@mui/x-license` (lint blocks it).
- Kits stay backend-agnostic: they take async functions, never call a specific API.
- Colors come from the theme (`var(--mui-palette-*)`), sizes from the tokens.
- Sample data in stories is neutral and fictional (Acme, Northwind, example.com).

By contributing you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md) and to license your contribution under the [MIT license](LICENSE).
