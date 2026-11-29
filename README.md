# Balance: BMI Calculator

A small, three-page website that calculates Body Mass Index (BMI), explains how to read the result, and documents the method and design choices behind it. The calculator turns weight and height into a BMI value and a category label, and the other pages explain the number and its limits.

## Pages

| Page | File | Purpose |
|------|------|---------|
| Calculator | `bmi.html` | Enter weight and height, get a BMI value and category badge |
| BMI guide | `guide.html` | Explains the formula, the adult categories and the limitations of BMI |
| About & method | `about.html` | Documents the calculation rules, input limits and color palette |

All pages share the same header (brand link and navigation), a card layout, and a footer. The current page is marked with `aria-current="page"` in the navigation.

## Project Structure

`guide.html` and `about.html` load the stylesheet as `bmi.css` and link to each other and to `bmi.html` in the same folder, which implies this layout:

```
project/
├── bmi.html     # calculator
├── guide.html   # BMI guide
├── about.html   # about & method
├── bmi.css      # shared styles
└── bmi.js       # calculator logic
```

**To run:** open `bmi.html` in any modern browser. There is no build step or dependency.

> **Check your paths:** the version of `bmi.html` I was given links to `../css/bmi.css` and `../js/bmi.js` and has no shared header or navigation, unlike the other two pages. It looks like an older version. If you keep the flat layout above, update its `<link>` and `<script>` paths and add the shared header and footer.

## Calculator (`bmi.html`)

### Inputs

| ID | Label | Constraints |
|----|-------|-------------|
| `weightInput` | Weight (in kg) | number, min 1, max 300, step 0.1, required |
| `heightInput` | Height (in cm) | number, min 30, max 250, step 0.1, required |

### Controls and result elements

| Element | Role |
|---------|------|
| `.btn-calculate` | Calls `calculateBMI()` |
| `.btn-reset` | Calls `resetForm()` |
| `#resultBox` | Result panel, `aria-live="polite"` so screen readers announce updates |
| `#bmiValue` | Calculated BMI, shows `--` until calculated |
| `#categoryBadge` | Category label, styled as a badge |

Both buttons use `type="button"`, so they never submit a form or reload the page.

### Calculation rules

The calculator converts centimetres to metres and applies:

```
BMI = weight (kg) ÷ height (m)²
```

- The result is displayed to **one decimal place**.
- The category is chosen from the **unrounded** value, using the thresholds 18.5, 25 and 30.
- The input limits (1–300 kg, 30–250 cm) stop empty, non-positive or implausible entries from producing a result.

```js
const heightM = heightCm / 100;
const bmi = weightKg / (heightM * heightM);

let category;
if (bmi < 18.5)      category = 'Underweight';
else if (bmi < 25)   category = 'Normal weight';
else if (bmi < 30)   category = 'Overweight';
else                 category = 'Obese';
```

Example: 70 kg and 175 cm gives 70 ÷ (1.75 × 1.75) = 22.9, which is the normal range.

### Categories

| Category | BMI range |
|----------|-----------|
| Underweight | below 18.5 |
| Normal weight | 18.5 to below 25 |
| Overweight | 25 to below 30 |
| Obese | 30 and above |

The guide page names two of these differently: "Healthy range" for Normal weight and "Obesity" for Obese. Pick one set of labels and use it on every page.

## BMI guide (`guide.html`)

A static, educational page with these sections:

1. **How BMI is calculated:** the formula and the 70 kg / 175 cm example in a highlighted tile.
2. **Adult category reference:** four tiles (Underweight, Healthy range, Overweight, Obesity). Each gives the range and a short note suggesting that a healthcare professional can help interpret the result.
3. **Important limitations:**
   - BMI does not distinguish muscle from fat or show where body fat is carried.
   - Age, pregnancy, body composition and health history affect interpretation.
   - The adult categories should not be used for children or teenagers.
4. **Disclaimer:** the site is educational and does not provide medical advice.

## About & method (`about.html`)

Documents how the calculator works (the calculation rules above) and explains the visual design.

### Core palette

| Role | Hex | RGB | Reason |
|------|-----|-----|--------|
| Page background | `#0B1120` | 11, 17, 32 | Deep navy that separates the page from its cards |
| Card surface | `#111827` | 17, 24, 39 | Slightly lighter, giving hierarchy without a bright page |
| Action accent | `#2DD4BF` | 45, 212, 191 | Teal for clickable actions and the active page |
| Primary text | `#F3F4F6` | 243, 244, 246 | Near-white for strong contrast on dark surfaces |

### Category colors

The about page gives the background RGB for each category. The hex values below are my conversions of those RGB values.

| Category | Tone | Background RGB | Hex |
|----------|------|----------------|-----|
| Underweight | Warm yellow | 59, 53, 27 | `#3B351B` |
| Normal range | Green | 22, 57, 47 | `#16392F` |
| Overweight | Orange | 69, 48, 27 | `#45301B` |
| Obesity | Rose | 69, 31, 43 | `#451F2B` |

Design principles from the page:

- The palette is deliberately limited: one dark neutral base, one teal accent, and four muted category colors.
- Each color is a reusable CSS variable rather than one-off decoration.
- Category colors are always paired with text labels, so meaning does not depend on color alone.
- The same category mapping is used in the result badge and the reference table.

## CSS (`bmi.css`)

One stylesheet is shared by all three pages. Selectors used across the HTML:

| Selector | Used for |
|----------|----------|
| `.site-shell` | Outer page wrapper |
| `.site-header`, `.brand`, `.site-nav` | Header, logo link, navigation (`[aria-current="page"]` marks the active link) |
| `.content-card` | Main card on the guide and about pages |
| `.page-heading`, `.eyebrow` | Page title block and small label above the title |
| `.content-grid`, `.info-tile`, `.formula-tile` | Guide page tiles and the highlighted formula tile |
| `.palette-list`, `.palette-item`, `.swatch` | Palette rows on the about page |
| `.swatch-page`, `-surface`, `-accent`, `-text` | Core palette swatches |
| `.swatch-underweight`, `-normal`, `-overweight`, `-obese` | Category swatches |
| `.disclaimer`, `.page-footer` | Disclaimer text and footer |
| `.calculator-card`, `.input-group`, `.button-group`, `.btn-calculate`, `.btn-reset` | Calculator layout and controls |
| `.result-box`, `.result-title`, `.bmi-value`, `.category-badge` | Result display |
| `.reference-section` | Category reference table |

## JavaScript (`bmi.js`)

Only the calculator page uses JavaScript. Two global functions must be defined:

- **`calculateBMI()`**: reads both inputs, validates them against the limits, computes the BMI, writes it (one decimal) to `#bmiValue`, writes the category to `#categoryBadge` with the matching category style, and shows `#resultBox`.
- **`resetForm()`**: clears both inputs, resets `#bmiValue` and `#categoryBadge` to `--`, removes the category style, and hides `#resultBox` again.

## Accessibility

- The navigation has an `aria-label` and marks the current page with `aria-current`.
- The result box is an `aria-live` region.
- Category meaning is carried by text labels as well as color.
- The decorative swatches use `aria-hidden="true"`.

## Limitations

- BMI is a general screening indicator, not a diagnosis.
- The adult categories do not apply to children and teenagers.
- This site is educational and does not provide medical advice.

## Source coverage

The HTML for all three pages was provided, so the pages, inputs, ranges, rules, palette values and text above are taken directly from them. `bmi.css` and `bmi.js` were not provided. Their sections list what the HTML requires of them, not their actual contents.
