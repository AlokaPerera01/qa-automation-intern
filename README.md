*SauceDemo QA Automation - Intern Assignment*



Automated test suite for https://www.saucedemo.com, built with **Playwright + TypeScript**.



**Framework choice**

Chose Playwright over Cypress/Selenium for its built-in auto-waiting (fewer flaky tests),native trace/screenshot/video capture on failure, and straightforward TypeScript support.





**Setup**

```bash

npm install

npx playwright install

```



**Running the tests**

```bash

npx playwright test          # run all tests, headless

npx playwright test --headed # watch the browser while it runs

npx playwright show-report   # view the HTML report after a run

```




**Project structure**

  - tests/       - test specs (login, purchase flow, sanity)

  - pages/       - Page Object classes (LoginPage, ProductsPage, etc.)

  - fixtures/    - test data kept separate from test logic






**Bonus: CI Pipeline**

Chose the GitHub Actions option - `.github/workflows/playwright.yml` installs dependencies and runs the full suite on every push/PR to main, uploading the HTML report as a build artifact.





