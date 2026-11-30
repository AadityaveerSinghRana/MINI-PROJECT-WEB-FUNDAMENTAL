# Balance BMI Calculator

A lightweight, browser-based BMI calculator with a guide to interpreting the result and practical health information. BMI is a screening measure, not a diagnosis.

## Pages

- `bmi.html` — enter weight and height to calculate BMI and view the standard adult category.
- `guide.html` — explains the BMI formula, adult ranges, limitations, possible health concerns, and ways to stay active and fit.
- `about.html` — describes the calculation method, input limits, health concerns, and healthy lifestyle habits.

## Run locally

Open `bmi.html` in a modern web browser. The site uses plain HTML, CSS, and JavaScript and requires no build step or dependencies.

## Calculation

The calculator converts height from centimetres to metres and applies:

```text
BMI = weight (kg) ÷ height (m)²
```

The result is displayed to one decimal place. Category thresholds use the unrounded BMI:

| Adult category | BMI |
|---|---:|
| Underweight | Below 18.5 |
| Normal weight | 18.5 to below 25 |
| Overweight | 25 to below 30 |
| Obesity | 30 and above |

Inputs are limited to 1–300 kg and 30–250 cm. These ranges and categories are intended for general adult reference and are not suitable for assessing children or teenagers.

## Health information

The guide and About page cover health concerns that may merit professional advice and general habits such as regular movement, strength training, balanced meals, and adequate sleep. Individual health needs vary; consult a qualified healthcare professional for personal advice.
