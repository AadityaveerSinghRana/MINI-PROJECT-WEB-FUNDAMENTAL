# BMI Calculator

A small, single-page web app that calculates Body Mass Index (BMI) from weight and height and shows the WHO weight category.

## Project Structure

```
project/
├── html/
│   └── bmi.html      # page structure
├── css/
│   └── bmi.css       # styling (linked as ../css/bmi.css)
└── js/
    └── bmi.js        # logic (loaded as ../js/bmi.js)
```

`bmi.html` uses relative paths, so it must sit in a folder next to `css/` and `js/`.

**To run:** open `html/bmi.html` in any modern browser. No build step or dependencies are needed.

## HTML (`bmi.html`)

The page is a single `<main class="calculator-card">` with four parts:

| Part | Element | Purpose |
|------|---------|---------|
| Header | `<header>` | Title and tagline |
| Input section | `<section>` | Weight and height fields, Calculate and Reset buttons |
| Result box | `#resultBox` | Shows the BMI number and category badge (`aria-live="polite"` for screen readers) |
| Reference table | `.reference-section` | Static table of WHO categories |

### Inputs

| ID | Label | Type | Constraints |
|----|-------|------|-------------|
| `weightInput` | Weight (in kg) | number | min 1, max 300, step 0.1, required |
| `heightInput` | Height (in cm) | number | min 30, max 250, step 0.1, required |

### Buttons

| Class | Text | Handler |
|-------|------|---------|
| `.btn-calculate` | Calculate BMI | `onclick="calculateBMI()"` |
| `.btn-reset` | Reset | `onclick="resetForm()"` |

Both use `type="button"`, so they never submit a form or reload the page.

### Result elements

| ID | Initial content | Role |
|----|-----------------|------|
| `resultBox` | – | Wrapper that can be shown or hidden |
| `bmiValue` | `--` | Shows the calculated BMI |
| `categoryBadge` | `--` | Shows the category name as a badge |

### WHO categories

| Category | BMI range |
|----------|-----------|
| Underweight | < 18.5 |
| Normal weight | 18.5 – 24.9 |
| Overweight | 25.0 – 29.9 |
| Obese | ≥ 30.0 |

## CSS (`css/bmi.css`)

The stylesheet needs to cover these selectors:

| Selector | Styles |
|----------|--------|
| `.calculator-card` | Centered card (max width, padding, rounded corners, shadow) |
| `header h1`, `header p` | Title and tagline typography |
| `.input-group`, `label`, `input` | Stacked label and input layout, focus and invalid states |
| `.button-group` | Row layout for the two buttons |
| `.btn-calculate`, `.btn-reset` | Primary and secondary buttons, hover and active states |
| `.result-box` | Result panel, usually hidden until a result exists |
| `.result-title`, `.bmi-value` | Label and large BMI number |
| `.category-badge` | Pill-shaped badge, color varies by category |
| `.reference-section`, `table`, `th`, `td` | Reference table styling |

Suggested category colors: Underweight – blue, Normal – green, Overweight – orange, Obese – red, usually applied through modifier classes toggled by the JavaScript.

## JavaScript (`js/bmi.js`)

The HTML calls two global functions, so both must be defined at the top level.

### `calculateBMI()`

Runs when Calculate BMI is clicked:

1. Read `weightInput` (kg) and `heightInput` (cm).
2. Validate that both are numbers within the allowed ranges.
3. Convert height to metres and compute the BMI.
4. Write the value (rounded to 1 decimal) into `#bmiValue`.
5. Pick the category and write it into `#categoryBadge`, updating its style class.
6. Reveal `#resultBox`.

**Formula:** `BMI = weight (kg) / (height (m) × height (m))`, where `height (m) = height (cm) / 100`.

```js
const heightM = heightCm / 100;
const bmi = weightKg / (heightM * heightM);

let category;
if (bmi < 18.5)      category = 'Underweight';
else if (bmi < 25)   category = 'Normal weight';
else if (bmi < 30)   category = 'Overweight';
else                 category = 'Obese';
```

Example: 70 kg and 175 cm gives 70 / (1.75 × 1.75) = 22.9, which is Normal weight.

### `resetForm()`

Runs when Reset is clicked. Clears both inputs, sets `#bmiValue` and `#categoryBadge` back to `--`, removes any category style class, and hides `#resultBox`.

## Notes and Limitations

- BMI is a general screening indicator. It does not distinguish muscle from fat and is not a medical diagnosis.
- The WHO adult categories do not apply to children and teenagers, who use age- and sex-specific percentiles.
- The HTML input limits are only hints, so the JavaScript should validate values itself.
- WHO also divides underweight and obesity into finer classes; this page shows only the four main ones.
