# Steroid conversion calculator: completion report

**Report date:** 11 December 2026
**Site:** jackofallorgans.com, Medical Calculators plugin, legacy folder `steroid-calculator`, shortcode `[steroid_calculator]`
**Status:** Rewrite mostly done; **not committed, not live**. The upload zip is out of date and the CSS is only partly scoped for the site.

## Baseline (last commit, 12 Nov 2023)

The repository has two commits ("Initial commit", "Code"). That version had:
- 5 steroids (betamethasone, dexamethasone, hydrocortisone, methylprednisolone, triamcinolone). Prednisone and prednisolone were missing.
- No input check. An empty or negative dose gave `0.0 mg` or a negative result, and results were rounded to 1 decimal place, so small dexamethasone doses showed as `0.0` or `0.1`.
- An inline `onclick` handler, hard-coded `<option>` lists, no source citation and no reference table.

## Work done (uncommitted, 8 Dec 2026)

### Calculator (`script.js`)
- Steroid data is held in one table (equivalent dose, mineralocorticoid potency, biological half-life). Both drop-downs and the reference table are built from it, so they can't drift apart.
- Added **prednisone** and **prednisolone** (5 mg). Default conversion is prednisone → hydrocortisone.
- Equivalent doses: hydrocortisone 20 mg, prednisone/prednisolone 5 mg, methylprednisolone 4 mg, triamcinolone 4 mg, dexamethasone 0.75 mg, betamethasone 0.75 mg.
- Results are rounded to 4 significant figures instead of 1 decimal place, so small doses no longer round to zero.
- Doses of zero, negative or blank are rejected with a browser validation message. Results outside the numeric range are caught.
- The result clears when any input changes, so an old answer is never shown next to new inputs.
- Result text: "*X* mg prednisone ≈ *Y* mg hydrocortisone for anti-inflammatory effect."

### Page (`index.html`)
- Semantic `<main>`/`<form>`; labels wrap their controls. `lang="en-NZ"`.
- The result is a `role="status"` live region, so screen readers announce it.
- New **Steroid comparison** table: equivalent dose, mineralocorticoid potency and biological half-life (short, intermediate, long acting), with an explanatory note. The table scrolls sideways in its own keyboard-focusable region on narrow screens.
- Footer cites sources: equivalent doses from the prednisone prescribing information (DailyMed, §2.4); potencies and half-lives from Endotext Table 1.

### Styling (`style.css`)
- New look: teal accent card, 44 px minimum touch targets, visible focus outline, tabular figures in the table.
- Responsive form: 4 columns, 2 columns below 730 px, 1 column below 480 px.
- **In progress:** a later edit (8 Dec, 7:00 pm) began scoping the CSS for WordPress. It removed the global `:root`, `body`, `h1`/`h2` and `p` rules and moved the card style under `.joao-inline-tool main`.

### Packaging
- `E:\Github\Steroid Calculator\steroid-calculator.zip` was made on 8 Dec at 6:48 pm. Its `index.html` and `script.js` match the current files, but its `style.css` is the **older, unscoped version**.

## Open issues before upload

1. **The CSS is half-scoped.**
   - Nothing on the page adds the class `joao-inline-tool`, so the card styling now applies nowhere unless the theme provides that wrapper. If the theme doesn't, the card border, padding and width are lost both on the site and standalone.
   - The remaining rules are still global (`form`, `label`, `input`, `select`, `button`, `table`, `th`, `td`, `footer`, `a`, `:focus-visible`). They will restyle the theme's own forms, buttons, tables and links on the same page.
   - **Fix:** wrap the markup in one class (for example `.steroid-calc`) and prefix every rule with it.
2. **`index.html` is a full document, but this calculator is embedded inline.** The plugin pastes the file's contents into the page, so `<!DOCTYPE>`, `<head>`, `<title>` and `<meta>` end up in the page body. The relative `style.css` and `script.js` tags also resolve against the WordPress page URL and will return 404. Either make it a fragment and let the plugin load the assets, or move it to the iframe pattern.
3. **The stylesheet name may not match the plugin's legacy definition.** The plugin's built-in definition for simple legacy calculators loads **`styles.css`**, but this repo has **`style.css`**. Check the current live folder (Dashboard → Calculators → Installed calculators → Download). Then do one of these: rename the file, or add a deliberate `calculator.json` (`"name"`, `"shortcode": "steroid_calculator"`, `"styles": ["style.css"]`, `"scripts": ["script.js"]`, `"jquery": false`).
4. **The zip is stale and badly shaped.**
   - It is missing the latest `style.css`.
   - Its top folder is `Steroids/` rather than `steroid-calculator/`.
   - It contains the whole `.git` folder. The plugin drops hidden files, but `.git` shouldn't be shipped.
   - **Fix:** rebuild it with the skill's `make-zip.ps1 -Folder steroid-calculator` after issues 1–3 are fixed.
5. **The clinical figures need a check against the cited source.**
   - Mineralocorticoid potencies are set as prednisone/prednisolone 0.3 and methylprednisolone 0. Several standard tables list about 0.8 for prednisone/prednisolone and about 0.5 for methylprednisolone.
   - Betamethasone is sometimes listed at 0.6 mg rather than 0.75 mg.
   - An attempt on 11 Dec to read Endotext Table 1 automatically was blocked by NCBI's bot check, so these values are **unverified**. Check them by hand against the table and update the data or the citation.
6. **Clinical page conventions aren't met yet.** The site's model (the NZTA footer) has a version and revision date in the footer, a short "guide only, use clinical judgement" caveat, and a note that data stays in the browser. None of these are on this page yet.
7. **The work isn't committed.** The 8 Dec changes exist only in the working tree. `git` isn't on PATH in this environment, so nothing was committed.

## Not tested
- No preview yet through the mock WordPress page (`preview.ps1`) or at 375 px width.
- No automated tests exist for this calculator.

## Suggested next steps
1. Scope the CSS under one wrapper class and convert `index.html` to a fragment (or the iframe pattern).
2. Resolve `style.css` vs `styles.css` / `calculator.json` against the live folder.
3. Verify the potency figures against Endotext, and add the version, date and caveat footer.
4. Preview it like WordPress, then build the zip with `make-zip.ps1 -Folder steroid-calculator`.
5. Commit, then upload via **Calculators → Installed calculators → Update: steroid-calculator** and clear the page/CDN cache.
