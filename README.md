# Playwright QA Portfolio

![Playwright Tests](https://github.com/krishna-yadav-45/playwright-qa-portfolio/actions/workflows/playwright.yml/badge.svg)

End-to-end **UI** and **API** test automation built with **Playwright + TypeScript**.
Tests run against two public practice sites, so this repo contains no company code.

| Layer | Target | What is tested |
|---|---|---|
| UI | [SauceDemo](https://www.saucedemo.com) | Login, logout, cart, checkout |
| API | [Restful-Booker](https://restful-booker.herokuapp.com) | Auth, create, read, update, patch, delete, schema |

**26 tests** (15 UI + 11 API) plus one setup step.

## Tech stack

- Playwright Test + TypeScript
- Page Object Model and custom fixtures
- Playwright HTML report and Allure report
- GitHub Actions CI
- dotenv, Faker (test data), Zod (API schema validation), Prettier

## Project structure

```text
.
├── api/            # API client (BookingClient)
├── pages/          # Page Objects: Login, Inventory, Cart, Checkout
├── fixtures/       # Custom fixtures: pages, API with cleanup
├── test-data/      # Data builders and schemas
├── utils/          # Helpers (price calculation)
├── tests/
│   ├── setup/      # Logs in once and saves the session
│   ├── ui/         # UI tests
│   └── api/        # API tests
└── .github/workflows/playwright.yml
```

## Key design decisions

- **Login once:** a setup project saves the session to `.auth/user.json`; UI tests reuse it instead of logging in every time.
- **Page Object Model:** locators and actions live in page classes; tests only describe behaviour.
- **Data-driven negative tests:** login and checkout error cases run from a data table.
- **Tags:** `@smoke` and `@regression` allow running a fast subset.
- **API cleanup fixture:** a booking is created before the test and deleted after it, so no junk data is left behind.
- **Schema validation:** API responses are checked with Zod.
- **No hard-coded totals:** expected price, tax and total are calculated in a helper.

## Getting started

```bash
git clone https://github.com/krishna-yadav-45/playwright-qa-portfolio.git
cd playwright-qa-portfolio
npm ci
npx playwright install chromium
```

Create a `.env` file from the example (on Windows use `copy`):

```bash
cp .env.example .env
```

## Run the tests

```bash
npm test                                   # everything
npm run test:ui                            # UI tests only
npm run test:api                           # API tests only
npx playwright test --grep "@smoke"        # smoke tests only
npx playwright test --ui                   # interactive UI mode
```

## Reports

```bash
npm run report                             # Playwright HTML report
npm run allure:generate && npm run allure:open
```

## CI

GitHub Actions runs the full suite on every push and pull request.
The Playwright report and Allure results are saved as build artifacts.

## Notes

Public demo sites can be slow or change without notice. If a test fails, check whether the site itself is available.

## Author

Built by Krishna Yadav ([@krishna-yadav-45](https://github.com/krishna-yadav-45)).