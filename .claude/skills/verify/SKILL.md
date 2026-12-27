---
name: verify
description: Check a BragBoard change in the running app, not only in the build. Use after changing the board, cards, composer, header, theme or storage, and when the user types /verify.
---

# Verify a change

1. **Code checks.** `npm run build` (types and bundle) and `npm run lint`.
2. **Server.** Desktop app: `preview_start` when `.claude/launch.json` has a config for it. Cloud or terminal: `npm run dev` in the background and open the page with Playwright. Vite prints the address, usually `http://localhost:5173`.
3. **Look at the change itself** at widths 1440 and 375, in light and dark theme where the app has both:
   - no horizontal scroll, no clipped text;
   - browser console without errors;
   - hover, focus and keyboard work on whatever was touched.
4. **Report** what was opened and checked, with a desktop and a mobile screenshot of the changed place. Name anything that could not be checked.

The board lives in localStorage and starts empty. Add a few test cards first: short text, long text, one with an image, one life-changing. After touching storage or cards, also check add, edit, delete, reorder, reload, and JSON export then import.
