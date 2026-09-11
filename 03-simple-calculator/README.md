# ➗ OmniCalc Glass — Modern Glassmorphism Calculator

[![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla%20ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://github.com/girishm03/JavaScript-Projects)
[![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?logo=css3&logoColor=white)](https://github.com/girishm03/JavaScript-Projects)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?logo=html5&logoColor=white)](https://github.com/girishm03/JavaScript-Projects)

Part of the [**⚡ 15 JavaScript Projects Suite**](../README.md).

---

## 📖 Overview

**OmniCalc Glass** is a high-precision, fluent calculator web application crafted with pure Vanilla JavaScript and a cutting-edge **Cyberpunk Glassmorphism** design aesthetic. It combines robust arithmetic evaluation with full keyboard shortcuts, floating-point correction, and an interactive calculation tape history panel.

---

## ✨ Features

- **Fluent Glassmorphism**: Frosted glass panels (`backdrop-filter: blur`), subtle gradients, and reactive button click ripples.
- **Arithmetic Engine**: Addition, subtraction, multiplication, and division with chaining operator support.
- **Floating-Point Precision Fix**: Automatically eliminates standard IEEE-754 floating-point rounding quirks (e.g., `0.1 + 0.2 = 0.3` instead of `0.30000000000000004`).
- **Interactive Calculation Tape**: Built-in slide-out history drawer recording every equation. Click any prior calculation to re-populate the display.
- **Error Handling**: Graceful zero-division protection (`Error` display with automatic reset state).
- **Formatted Digit Grouping**: Real-time US number formatting with thousand commas for high readability.
- **Complete Keyboard Navigation**: Full tactile support for desktop power users.

---

## ⌨️ Keyboard Shortcuts Reference

| Key(s) | Action |
|--------|--------|
| `0` - `9` | Input Numbers |
| `.` | Append Decimal Point |
| `+`, `-`, `*`, `/` | Basic Operators (`+`, `-`, `×`, `÷`) |
| `Enter` or `=` | Calculate Result |
| `Backspace` | Delete Last Entered Digit |
| `Escape` | All Clear (AC) |
| `h` or `H` | Toggle Calculation History Drawer |

---

## 🛠️ Tech Stack & Concepts

- **JavaScript (ES6+)**:
  - Pure state machine architecture (`currentValue`, `previousValue`, `currentOperator`, `shouldResetScreen`).
  - Event delegation on the keypad grid (`data-action`, `data-number`, `data-operator`).
  - Keydown event listeners with key normalization.
- **CSS3 Modern Styling**:
  - `backdrop-filter: blur(16px)` with layered semi-transparent borders.
  - CSS Custom Properties (Variables) for theming and color palettes.
  - Flexbox and CSS Grid layout systems.

---

## 🚀 How to Run

1. Open [`index.html`](index.html) in any modern web browser.
2. Or return to the [**Master Suite Hub**](../index.html) to browse all 15 projects.
