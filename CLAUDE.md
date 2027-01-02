# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Frontend for [pnginsects.com](https://www.pnginsects.com/), an image gallery of Papua New Guinea insects organized by taxonomic order. Next.js 16 (App Router, Turbopack), React 19, TypeScript 7, Tailwind CSS 4, Zustand. The backend is a separate private repo: an Express server that reads images from Cloudinary and returns them grouped by section.

## Commands

```bash
npm run dev
npm run build
npm run check         # Biome lint, formatting and import order; read-only
npm run check:write   # the same, applying safe fixes (also sorts Tailwind classes, but not `@apply`)
npm run typecheck     # `next typegen`, then `tsc --noEmit`
npm run validate      # check, then typecheck
```

There are no tests. `validate` runs the same checks as CI. Biome rules set to `warn` are reported but don't fail it. `npm run build` type checks but doesn't lint.

Use `typecheck` rather than plain `tsc`: `next typegen` creates the gitignored `next-env.d.ts` (without it, image imports fail to resolve) and refreshes the route types in `.next/`, which otherwise report errors after a page is renamed or removed. `typecheck:watch` skips that step.

Husky hooks (`.husky/`), installed by the `prepare` script on `npm install`:

- pre-commit: `lint-staged` runs `biome check --write` on staged files, so a commit can include automatic fixes.
- pre-push: `npm run validate`.

`prepare` is `husky || true` so that installs without dev dependencies don't fail; keep the `|| true`.

CI (`.github/workflows/test.yml`) runs `check:ci` (the same checks as `check`, with problems reported as GitHub annotations) and `typecheck` on pull requests, except those that only touch paths in its `paths-ignore`. It doesn't run `npm run build`, which needs the backend, so build locally after changes that could break it.

The Node major version is set in `.nvmrc` (used by CI) and `engines` in `package.json`. When upgrading, change both, along with `@types/node`.

Biome (`biome.json`) replaces ESLint and Prettier. It skips `public/` and gitignored files. To silence a rule, use `// biome-ignore lint/<group>/<rule>: <reason>`. The existing `useExhaustiveDependencies` ignores are deliberate: those effects rerun when the "extra" dependency changes, so don't remove it.

`agentRules` and `experimental.agentUpgrade` are off in `next.config.js` so that `next dev` doesn't generate an `AGENTS.md`; keep them off. If one appears anyway (for example, after `next dev` ran on an older commit), don't commit it. Docs matching the installed Next.js version are in `node_modules/next/dist/docs/`.

TypeScript 7 has no JavaScript compiler API, so tools that need one (such as `typescript-eslint`) won't work with it. Tailwind, PostCSS and TypeScript are in `devDependencies`, but `npm run build` needs them, so don't build after `npm ci --omit=dev`.

## Environment

Set in `.env.local` and read in `utils/lib/constants.ts`:

- `BACKEND_URL`: required, without a trailing slash. Pages fetch from it on the server, including during `npm run build`, so the backend must be reachable to build.
- `CLOUDINARY_URL_PREFIX`: exported as `cloudinaryUrlPrefix`, but nothing imports it.

## Architecture

**Imports.** Use `@/` for anything in another folder, including `@/public/...` images, and `./` within the same folder. There is no `baseUrl` (TypeScript 7 removed it), so bare paths like `components/...` don't resolve.

**Data flow.** `getImages(endpoint)` in `utils/funcs/index.tsx` is the only data fetch. On each order page, three async server components (`MobileSubnav`, `Subnav`, `ImageGallery`) call it independently with the same `name`; it is wrapped in React `cache()`, so they share one request. Each passes its data to a `*Contents` client component. The response type is `CloudinaryResources` in `utils/models/index.ts`: `sections` drives the subnavs, `resources` drives the gallery.

**The page name ties things together.** Each order page passes `data.name` from its JSON file to the three components; the nav and the home page use `NavName` (`utils/models/index.ts`). The two must match: the value is the nav label and, lowercased, the URL segment and backend endpoint. Lepidoptera and Odonata are only parents: their pages are nested (`/lepidoptera/moths`), but the endpoint is just the child name (`moths`). The enum key `dragonfiles` is a typo; its value, `"Dragonflies"`, is correct.

**Order data.** `data/<endpoint>.json` holds each order page's `name`, `title` (used for the page heading and `<title>`; the root layout's template adds the site name) and `description` (meta description). The intro text is still in the page. `families` and their `images` aren't used yet: the gallery and subnavs still come from the backend. Conventions in those lists:

- Family slugs are unique within a file and sorted; image slugs are `<family-slug>-<n>`, numbered from 1 in list order, so reordering or inserting images changes them.
- `sourceName` is the original Cloudinary filename without its extension. Keep it exactly as it is, typos included; spelling fixes go in `name`.
- `isSpec: true` means only the genus is known. Images without a genus or species usually have only `slug` and `sourceName`, even if the filename gives a tribe or subfamily.
- Exact duplicate photos and deleted (0-byte) Cloudinary placeholders are left out, so counts can be lower than the backend's.

The originals are in the gitignored `images/` folder, so it may be missing. Most are named by image slug.

**Adding an order page** means updating all of these:

1. `NavName` in `utils/models/index.ts`
2. `links` in `components/layout/Navbar.tsx`
3. `validPaths` in `components/layout/BackToTop.tsx`, or the desktop back-to-top button stays hidden
4. `data/<endpoint>.json`, with the same `name` as in `NavName`
5. a new `app/<order>/page.tsx`, copied from an existing order page
6. the backend, which must serve the matching endpoint

**Section names double as anchors.** Subnav links go to `#<section>`, matching the `id={sectionName}` set in `ImageGalleryContents`. The subnavs also use them as React keys, so they must be unique within a page. The section name `"Tiles"` is special: it renders without a heading or border.

**Scroll state.** The Zustand store is the default export of `utils/hooks/index.ts`. `PageHeaderBoundary` and `FooterBoundary` are intersection-observer sentinels that write to it, and the back-to-top buttons (`BackToTop`, `MobileSubnavContents`) read from it. The buttons scroll `#wrapper` into view. `InView` doesn't call `onChange` for an element that starts out of view, so `PageHeaderBoundary` resets its value on unmount; keep that, or the buttons can stay hidden on the next page. `currentVisibleSection` is written by `ImageGalleryContents`, but nothing reads it.

**Modal.** `Modal` and `Backdrop` portal into `#modal` and `#backdrop` in `app/layout.tsx`. `SingleImage` locks scrolling by adding the `scroll-lock` class to `#wrapper`, so keep those three ids.

**Captions are HTML** generated by the backend and rendered with `dangerouslySetInnerHTML` in `SingleImage` and `Modal`.

## Styling

- Tailwind is configured in `app/globals.css`; there is no `tailwind.config` file. Its `@theme` block replaces the default palette: only `black`, `white`, `primary-*` and `neutral-*` exist, so classes such as `bg-red-500` generate nothing.
- Tailwind skips gitignored paths when it scans for class names. Keep `.gitignore` directory rules anchored (`/images/`, not `images`), or classes used only in `components/images/` disappear from the CSS.
- `@custom-variant hover` in `globals.css` deliberately restores hover on touch devices. The Lepidoptera and Odonata submenus in `Navbar` open with `lg:group-hover:block` and need it.
- Dark mode is class-based (`@custom-variant dark` in `globals.css`): `DarkModeSelect` toggles `dark` on `<html>` and stores the choice in `localStorage.colorScheme`.
- Shared page layout classes (`page-wrapper`, `article-container`, `intro`) are in `app/globals.css`.
- `next/image` is restricted in `next.config.js`: remote images only from `res.cloudinary.com`, and only the listed `qualities`. A `quality` prop that isn't listed is silently changed to the closest one, so add new values there. The short lists of widths are deliberate, to limit Cloudinary bandwidth.
