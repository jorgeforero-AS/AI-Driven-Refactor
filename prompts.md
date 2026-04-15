# Prompts Used with AI

---

## Prompt 1 – Identify Elements and Request POM Refactor

```
Refactor this Playwright test into Page Object Model (POM).
Extract selectors into a class and group actions into methods.
Keep the same assertions and behavior.

import { test, expect } from '@playwright/test';

test('login test legacy', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  const message = await page.locator('#flash').textContent();
  await expect(message).toContain('You logged into a secure area!');
});
```

---

## Prompt 2 – Improve Selectors and Maintainability

```
Improve the selectors if possible and make the code more maintainable.
Use descriptive property names in the Page Object class.
Add JSDoc comments to document the constructor and methods.
```

---

## Prompt 3 – Generate the Refactored Test File

```
Generate the new test file using the Page Object class created above.
The test file should import LoginPage from '../pages/login.page.js',
instantiate it, call goto(), login(), and getMessage(),
and assert that the message contains 'You logged into a secure area!'.
```

---

## AI Response Summary

The AI identified the following elements in the legacy script:

| Element         | Legacy Selector              | POM Property       |
|-----------------|------------------------------|--------------------|
| Username field  | `#username`                  | `usernameInput`    |
| Password field  | `#password`                  | `passwordInput`    |
| Submit button   | `button[type="submit"]`      | `loginButton`      |
| Flash message   | `#flash`                     | `flashMessage`     |

Actions were encapsulated into:
- `goto()` – navigates to the login page
- `login(username, password)` – fills credentials and submits
- `getMessage()` – retrieves the flash message text
