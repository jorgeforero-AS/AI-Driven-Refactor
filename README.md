# AI-Driven Refactor - Page Object Model (POM)

## Description

This project demonstrates how to migrate a legacy Playwright test into the **Page Object Model (POM)** design pattern using AI assistance.

The original test had hardcoded selectors spread directly inside the test function. After the AI-driven refactor, all selectors and interactions are encapsulated inside a dedicated `LoginPage` class, making the test more maintainable, readable, and scalable.

---

## Project Structure

```
AI-Driven Refactor/
├── legacy/
│   └── login.spec.js          ← Original test (hardcoded selectors)
├── refactored/
│   ├── pages/
│   │   └── login.page.js      ← Page Object class
│   └── tests/
│       └── login.spec.js      ← Refactored test using POM
├── prompts.md                 ← AI prompts used during refactor
├── playwright.config.js       ← Playwright configuration
├── package.json
└── README.md
```

---

## What Changed

| Aspect             | Legacy                              | Refactored (POM)                        |
|--------------------|-------------------------------------|-----------------------------------------|
| Selectors          | Hardcoded inside test               | Centralized in `LoginPage` class        |
| Navigation         | `page.goto(...)` inline             | `loginPage.goto()` method               |
| Login action       | Multiple `fill`/`click` calls       | Single `loginPage.login(user, pass)`    |
| Message retrieval  | Inline `locator().textContent()`    | `loginPage.getMessage()` method         |
| Reusability        | ❌ None                             | ✅ Can be reused across multiple tests  |

---

## How to Run

### 1. Install dependencies

```bash
npm install
```

### 2. Install Playwright browsers

```bash
npx playwright install
```

### 3. Run the legacy test

```bash
npx playwright test legacy/login.spec.js
```

### 4. Run the refactored test

```bash
npx playwright test refactored/tests/login.spec.js
```

### 5. Run all tests

```bash
npx playwright test
```

---

## Test Details

- **URL:** https://the-internet.herokuapp.com/login
- **Credentials:** `tomsmith` / `SuperSecretPassword!`
- **Assertion:** Flash message contains `'You logged into a secure area!'`

---

## AI Tools Used

- **Claude (Anthropic)** – Used to refactor the legacy test into POM, improve selector naming, and generate JSDoc documentation.

See [`prompts.md`](./prompts.md) for the exact prompts used.
