# Interactive Registration Form — Level 1 (Task 2)

A vanilla HTML, CSS, and JavaScript registration form built for the Codveda Technologies Front-End Development Internship (Level 1, Task 2).

## Objectives & Features

- Validates **Full Name**, **Email Address**, **Phone Number**, and **Password** in JavaScript with zero external dependencies.
- Displays dynamic inline error messages without reloading the page.
- Uses `focus`, `blur`, and `input` events for clear, real-time feedback.
- Evaluates password strength live with a progress bar, checklist indicators, and a Show/Hide toggle.
- Switches to an inline confirmation summary on valid submission (excluding the password) with a reset action.
- Responsive mobile-first layout with keyboard focus states and reduced-motion support.

## Project Structure

```text
Interactive Form/
├── .vscode/
│   └── settings.json       # Workspace editor settings (custom spell-check dictionary)
├── js/
│   ├── validators.js       # Pure validation rules and password strength evaluator
│   └── app.js              # DOM references, touched state, events, and view switching
├── style/
│   └── formstyling.css     # Theme tokens, responsive layout, focus and validation states
├── .gitignore
├── index.html              # Semantic form markup, ARIA attributes, and confirmation panel
└── README.md
```

## Validation Rules

| Field | Rules |
| :--- | :--- |
| **Full Name** | Trimmed, required, minimum 2 characters; allows Unicode letters (`\p{L}`), spaces, apostrophes, dots, and hyphens, and requires at least one letter. |
| **Email Address** | Trimmed, required; rejects internal spaces, consecutive dots (`..`), and addresses missing `@`, a domain, or a 2+ character TLD. |
| **Phone Number** | Trimmed, required; allows optional leading `+`, digits, spaces, dashes, and parentheses, requiring 7–15 digits after stripping formatting. |
| **Password** | Preserves spaces (not trimmed); requires 8+ characters, an uppercase letter (`A–Z`), a lowercase letter (`a–z`), a digit (`0–9`), and a non-whitespace symbol. Strength tiers: `idle` (`Not Entered`), `weak` (`< 8` chars or score `<= 2`), `fair` (score `3–4`), `strong` (score `5`). |

## Key Technical Decisions

- **Pure validation module (`js/validators.js`):** Keeps validation logic decoupled from DOM manipulation in `js/app.js` so rules stay readable and easy to test independently.
- **`novalidate` with semantic `required`:** Suppresses browser-native tooltips so JavaScript owns consistent inline error messaging while retaining required semantics.
- **Touched-state gating:** Avoids showing premature errors before a field is blurred or submitted; once touched, `input` events re-validate live so fixed errors clear right away.
- **Password UX safeguards:** The strength meter and checklist update on every keystroke, and the `blur` listener skips premature errors when focus moves directly to the Show/Hide toggle (`event.relatedTarget`).
- **Accessibility & safe DOM updates:** Uses `aria-invalid`, `aria-describedby`, `aria-live="polite"`, `aria-pressed`, non-color rule markers (`○` / `✓`), programmatic focus on the first invalid field (and `#confirmation-title` via `tabIndex = -1`), and `textContent` for confirmation output instead of `innerHTML`. The password value is cleared from the input on successful submit.

## Running Locally

Because `index.html` loads `js/app.js` as an ES module (`type="module"`), serve the folder over HTTP rather than opening the file directly via `file://`:

1. Open `Interactive Form/` in VS Code.
2. Start **Live Server** (`Go Live` in the status bar) on `index.html`.

No build step or package installation is required.

## Development Status

- [x] `dev` branch connected to GitHub (`Codveda-L1-Task2-Interactive-Form`)
- [x] Semantic form and confirmation markup (`index.html`)
- [x] Responsive stylesheet and state tokens (`style/formstyling.css`)
- [x] Pure validation rules and DOM event controller (`js/validators.js`, `js/app.js`)
- [ ] Full manual browser walkthrough (Show/Hide toggle, live meter, `focus`/`blur`, invalid submit focus, valid submit + reset)
- [ ] Responsive and keyboard-only pass across narrow, tablet, and desktop viewports
- [ ] Merge `dev` into `main` and deploy

## Wish You Happy experience With My Account Registration Form :)
