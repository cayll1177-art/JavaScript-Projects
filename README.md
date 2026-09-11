<div align="center">

# ⚡ The Ultimate JavaScript Suite
### 15 Production-Grade Web Applications & Interactive Portfolio Hub

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black&style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?logo=html5&logoColor=white&style=for-the-badge)
![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?logo=css3&logoColor=white&style=for-the-badge)
![Dependencies](https://img.shields.io/badge/Dependencies-0%20Zero-success?style=for-the-badge)
![Projects](https://img.shields.io/badge/Projects-15%20Complete-8A2BE2?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

<p align="center">
  A meticulously engineered collection of <b>15 modern web applications</b> built entirely from scratch with <b>100% Vanilla JavaScript</b>, responsive <b>CSS3 Glassmorphism</b>, and zero external framework bloat. Featuring a centralized, searchable <b>Master Hub</b> launcher.
</p>

[Explore Projects](#-project-directory--matrix) • [Master Hub](#-interactive-master-hub) • [Run Locally](#-quick-start) • [GitHub Pages](#-live-preview-on-github-pages)

---

</div>

## 📌 Repository Overview

This repository is a master showcase of modern JavaScript capabilities — transitioning systematically from **core DOM manipulation and algorithms** to **asynchronous Web APIs, audio synthesis, canvas rendering, and real-time state machines**.

Every project is self-contained in its own directory with clean, modular HTML, CSS, and JavaScript files, while also interconnected through the root `index.html` interactive launcher.

### ✨ Key Highlights
- **100% Pure Vanilla JS**: Zero frameworks, zero libraries, zero NPM overhead.
- **Glassmorphic Cyber-Minimalist UI**: Built using CSS custom variables, backdrop filters, smooth micro-interactions, and dark/light modes.
- **Progressive Difficulty Structure**: 3 distinct mastery tiers (Beginner, Intermediate, Advanced).
- **Modern Web APIs in Action**: Web Audio API, Web Speech API, Geolocation, Canvas 2D, LocalStorage, and REST APIs.
- **Production Clean Code**: Semantic HTML5, accessible ARIA attributes, event delegation, and robust error handling.

---

## 🎛️ Interactive Master Hub

The root [`index.html`](index.html) functions as an **App Store / Launcher** for all 15 projects:
- **Instant Search**: Real-time filtering by project title, keyword, feature, or tech tag.
- **Tier Filters**: Switch between *All (15)*, *Beginner (5)*, *Intermediate (5)*, and *Advanced (5)*.
- **Adaptive Theming**: Smooth dark/light theme switcher with `localStorage` persistence.
- **Direct Navigation**: Deep-links to open any application directly in the browser.

---

## 📋 Project Directory & Matrix

| # | Project Name | Codename | Level | Key Concepts & APIs | Directory Link |
|---|--------------|----------|-------|----------------------|----------------|
| **01** | **Digital Clock** | *CyberChronos* | 🟢 Beginner | `Date API`, `requestAnimationFrame`, SVG ring, timezones | [📂 `01-digital-clock`](./01-digital-clock/) |
| **02** | **To-Do List App** | *TaskFlow Pro* | 🟢 Beginner | `LocalStorage`, full CRUD, category filtering, search | [📂 `02-todo-list`](./02-todo-list/) |
| **03** | **Simple Calculator** | *OmniCalc Glass* | 🟢 Beginner | State machine, keyboard bindings, float precision, tape history | [📂 `03-simple-calculator`](./03-simple-calculator/) |
| **04** | **Quiz App** | *BrainPulse Trivia* | 🟢 Beginner | Interval timer, score streak multipliers, rank engine | [📂 `04-quiz-app`](./04-quiz-app/) |
| **05** | **Age Calculator** | *ChronoAge Precision* | 🟢 Beginner | Date arithmetic, leap year logic, Zodiac calculation | [📂 `05-age-calculator`](./05-age-calculator/) |
| **06** | **Form Validator** | *AuthShield* | 🟡 Intermediate | RegEx patterns, dynamic entropy strength meter, shake feedback | [📂 `06-form-validator`](./06-form-validator/) |
| **07** | **Number Guessing Game** | *Quantum Guess Arena* | 🟡 Intermediate | Proximity heat algorithm, 3 difficulty tiers, canvas confetti | [📂 `07-number-guessing-game`](./07-number-guessing-game/) |
| **08** | **Weather App** | *AeroCast Station* | 🟡 Intermediate | `Fetch API`, Geolocation, Open-Meteo REST API, dynamic weather themes | [📂 `08-weather-app`](./08-weather-app/) |
| **09** | **Quotes Generator** | *AuraQuote Studio* | 🟡 Intermediate | `Web Speech API` (TTS), Clipboard API, category filtering | [📂 `09-quotes-generator`](./09-quotes-generator/) |
| **10** | **Dark Mode Toggle** | *Lumina Theme Matrix* | 🟡 Intermediate | CSS Custom Properties, `matchMedia` auto-sync, FOUC prevention | [📂 `10-dark-mode-toggle`](./10-dark-mode-toggle/) |
| **11** | **Movie Search App** | *CineVerse Explorer* | 🔴 Advanced | OMDb API integration, debounced search, modal dialogs, watchlist | [📂 `11-movie-search-app`](./11-movie-search-app/) |
| **12** | **Typing Speed Test** | *VelocityType Pro* | 🔴 Advanced | Real-time WPM/CPM, live accuracy calculus, dynamic caret physics | [📂 `12-typing-speed-test`](./12-typing-speed-test/) |
| **13** | **Product Filter UI** | *AeroStore Engine* | 🔴 Advanced | Multi-facet filtering, dual price slider, sorting, cart drawer | [📂 `13-product-filter-ui`](./13-product-filter-ui/) |
| **14** | **Music Player** | *Aurora Beat* | 🔴 Advanced | `Web Audio API` synth chords, Canvas frequency visualizer, vinyl physics | [📂 `14-music-player`](./14-music-player/) |
| **15** | **Memory Card Game** | *CyberGlyph 3D* | 🔴 Advanced | 3D CSS card flipping, Fisher-Yates shuffle, particle burst | [📂 `15-memory-card-game`](./15-memory-card-game/) |

---

## 🌟 Featured Project Showcases

<details open>
<summary><b>➗ Project 03: OmniCalc Glass (Simple Calculator)</b></summary>
<br>

* **Glassmorphic UI**: Multi-layered frosted glass with reactive button ripples and active operator indicators.
* **Full Keyboard Accessibility**: Type directly on your keyboard (`0-9`, `+`, `-`, `*`, `/`, `Enter`, `Backspace`, `Escape`).
* **Calculation Tape History**: Slide-out drawer tracking previous calculations, with click-to-recall equations.
* **Floating-Point Precision Fix**: Automatically normalizes IEEE-754 precision anomalies (e.g., `0.1 + 0.2 = 0.3`).
* **Folder**: [`./03-simple-calculator/`](./03-simple-calculator/)
</details>

<details>
<summary><b>🎵 Project 14: Aurora Beat (Music Player & Audio Synthesizer)</b></summary>
<br>

* **Zero-External-Audio Synth**: Uses the browser's native `AudioContext` to synthesize melodious harmonic chords on the fly.
* **Real-time Canvas Frequency Visualizer**: Live animated wave visualizer responding dynamically to sound frequencies.
* **Vinyl Animation**: Realistic spinning disc with arm lift/drop transitions and interactive seek scrubber.
* **Folder**: [`./14-music-player/`](./14-music-player/)
</details>

<details>
<summary><b>⚡ Project 12: VelocityType Pro (Typing Speed Test)</b></summary>
<br>

* **High-Precision Metrics**: Dynamic Words-Per-Minute (WPM), Characters-Per-Minute (CPM), and error percentage calculation.
* **Caret Tracking**: Real-time bounding rect calculations for a smooth sliding cursor across words.
* **Local Record Storage**: Tracks and celebrates personal best speeds in `localStorage`.
* **Folder**: [`./12-typing-speed-test/`](./12-typing-speed-test/)
</details>

<details>
<summary><b>🌦️ Project 08: AeroCast (Atmospheric Weather Station)</b></summary>
<br>

* **Live Weather Data**: Integrated with Open-Meteo APIs for real-time temperature, wind, humidity, and 5-day forecasts.
* **One-Click GPS Location**: Automatically detects coordinates using the HTML5 `navigator.geolocation` API.
* **Contextual Weather Themes**: Background ambiance shifts dynamically depending on clear, rainy, cloudy, or snowy conditions.
* **Folder**: [`./08-weather-app/`](./08-weather-app/)
</details>

---

## 📁 Repository Structure

```
Javascript_Projects/
├── index.html                   # Master Hub & Interactive Application Launcher
├── hub-style.css                # Master Hub styling & Glassmorphic design system
├── hub-script.js                # Search, filtering, theme toggle & project registry
├── .gitignore                   # Standard web ignore definitions
├── README.md                    # Repository documentation and showcase guide
│
├── 01-digital-clock/            # CyberChronos Precision Clock
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── 02-todo-list/                # TaskFlow Pro Task Manager
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── 03-simple-calculator/        # OmniCalc Glass Calculator
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
│
├── 04-quiz-app/ ...             # Projects 04 through 15 follow identical structure
└── 15-memory-card-game/
    ├── index.html
    ├── style.css
    └── script.js
```

---

## 🚀 Quick Start

No installations, build steps, or package managers required. Simply clone and run!

### Option 1: Open Directly in Browser
```bash
# 1. Clone the repository
git clone https://github.com/girishm03/JavaScript-Projects.git

# 2. Navigate to project directory
cd JavaScript-Projects

# 3. Open index.html in your default web browser
# (On Windows, double-click index.html or run:)
start index.html
```

### Option 2: Run with VS Code Live Server
1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension (`ritwickdey.liveserver`).
3. Right-click [`index.html`](index.html) and select **"Open with Live Server"**.

### Option 3: Quick Local Server via NPX
```bash
npx serve .
```

---

## 🌐 Live Preview on GitHub Pages

You can host this entire suite on GitHub Pages with **one click**:

1. Go to your repository **Settings** on GitHub.
2. Click on **Pages** in the left sidebar.
3. Under **Build and deployment > Branch**, select `main` and root `/`.
4. Click **Save**.
5. Your interactive portfolio hub will be live at:
   ```
   https://girishm03.github.io/JavaScript-Projects/
   ```

---

## 🧠 Core Competencies Demonstrated

* **Modern JavaScript (ES6+)**: Arrow functions, destructuring, template literals, modules, spread operators, optional chaining, and classes.
* **DOM Operations**: Event bubbling and delegation, class manipulation, element creation, dynamic dataset attributes, and mutation observation.
* **Asynchronous Programming**: `Promises`, `async/await`, `fetch()` with REST APIs, graceful error catchers, and state handling.
* **Browser Web APIs**: Web Audio API (`AudioContext`, `AnalyserNode`), Web Speech Synthesis API, Geolocation API, HTML5 Canvas 2D, and LocalStorage.
* **Modern CSS3 Architectures**: Glassmorphism, CSS Custom Variables (Design Tokens), Flexbox, CSS Grid, smooth cubic-bezier transitions, and full responsive breakpoints.
* **Accessibility (a11y)**: Accessible color contrasts, ARIA roles, semantic markup, and full keyboard-navigable components.

---

## 👤 Author

**Girish M**
* **GitHub**: [@girishm03](https://github.com/girishm03)
* **Portfolio**: [Girish's Portfolio](https://github.com/girishm03/Portfolio)

---

## 📄 License

This repository is licensed under the **MIT License** — feel free to use these projects for personal learning, inspiration, and building your own portfolio!
