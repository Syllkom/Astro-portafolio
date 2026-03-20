# Blueprint

## Overview

This document outlines the plan and features for our Astro.js project. The primary goal was to refactor an existing React-based portfolio into a static, performant Astro site. The migration is now complete.

## Project Outline

*   **Framework:** Astro.js
*   **Styling:** Tailwind CSS
*   **Integrations:** `@astrojs/tailwind`, `astro-icon`
*   **Features:** 
    *   Header / Navbar
    *   Hero Section
    *   About Me (with interactive counter)
    *   Skills (with icons)
    *   Projects
    *   "LifeVibe" Section (with WebGL animation)
    *   Contact Form
    *   Footer
    *   Global styling with custom fonts and effects.
    *   Interactive RippleGrid background effect.
*   **Assets:**
    *   Images in `public/images/`
    *   Icons are managed via `astro-icon` and the required Iconify JSON packages.

## Initial Plan: React to Astro Refactor (Completed)

1.  **Replicated Folder Structure:** Created `public/images/`.
2.  **Cleaned Up Astro Boilerplate:** Deleted initial boilerplate files.
3.  **Refactored `Layout.astro`:** Updated `src/layouts/Layout.astro` with SEO metadata and global styles.
4.  **Created Astro Components:** Re-created all React components as `.astro` components in `src/components/`, adapting logic and preserving interactivity with client-side scripts where necessary.
5.  **Assembled Main Page:** Updated `src/pages/index.astro` to import and render all the new Astro components, creating the final page structure.

## Bug Fixes & Refinements

*   **Astro Component Syntax:** Fixed an `esbuild` compilation error (`Expected ">" but found "width"`) in `Projects.astro` by:
    1.  Refactoring an inline SVG defined as a JSX constant into its own dedicated Astro component (`DocumentIcon.astro`).
    2.  Importing the new component, which corrects the syntax and improves modularity.

*   **`astro-icon` Integration:** Resolved multiple errors related to `astro-icon`:
    1.  **Module Not Found:** Fixed `Cannot find module 'virtual:astro-icon'` by installing `astro-icon` and registering it in `astro.config.mjs`.
    2.  **Icon Set Not Found:** Fixed `Unable to locate the "lucide" icon set!` and `Unable to locate the "fa-brands" icon set!` errors by installing the required icon data packages: `npm install @iconify-json/lucide @iconify-json/fa-brands`.

*   **Tailwind CSS Integration:** Fixed a dependency conflict and multiple PostCSS errors by:
    1.  Removing conflicting `tailwindcss` and `@tailwindcss/vite` packages.
    2.  Installing the official `@astrojs/tailwind` integration.
    3.  Registering the `tailwind()` integration in `astro.config.mjs`.
    4.  Removing an unnecessary `@import "tailwindcss";` directive from the global stylesheet.
    5.  Adding `@tailwind base;`, `@tailwind components;`, and `@tailwind utilities;` to the global stylesheet to provide context for `@layer` directives.
