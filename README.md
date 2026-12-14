# Liverpool Cypress Automation

It implements e2e tests for the Liverpool Mexico website using Cypress, Cucumber, and the Page Object Model (POM) design pattern, to ensure high maintainability and BDD-driven collaboration.

The objective is to validate key functionalities of the e-commerce platform and demonstrate a maintainable and reusable test automation framework.


## Technologies

Cypress
JavaScript
Node.js
Cucumber
Gherkin


## Prerequisites

Before running the automated tests, make sure you have installed:

Node.js
npm
Google Chrome


## Installation

Clone the repository:

```bash
git clone https://github.com/monserratsj/liverpool-cypress-automation.git
```

Navigate to the project directory:

```bash
cd liverpool-cypress-automation
```

Install the project dependencies:

```bash
npm ci
```

## Test Execution

### Run all automated tests

Execute all test scenarios in Chrome with the browser visible:

```bash
npx cypress run --browser chrome --headed
```

### Run tests in headless mode

```bash
npx cypress run --browser chrome
```

### Open Cypress Test Runner

```bash
npx cypress open
```

Select E2E Testing, choose Chrome, and select the feature file to execute.

### Run an individual test case

```bash
npx cypress run --spec "cypress/e2e/features/01_product_search.feature" --browser chrome --headed
```

Replace the feature file name to execute a different test scenario.

## Automated Test Cases

| ID | Test Case | Expected Result |
|---|---|---|
| TC01 | Product Search | Search results related to the entered product are displayed. |
| TC02 | Product Details | The selected product details page is displayed. |
| TC03 | Price Validation | The product price is visible. |
| TC04 | Add to Shopping Cart | The website confirms that the product was added to the shopping bag. |

## Project Structure

```text
liverpool-cypress-automation/
├── cypress/
│   ├── e2e/
│   │   ├── features/
│   │   │   ├── 01_product_search.feature
│   │   │   ├── 02_search_results.feature
│   │   │   ├── 03_price_validation.feature
│   │   │   └── 04_add_to_cart.feature
│   │   ├── pages/
│   │   │   ├── BasePage.js
│   │   │   ├── HomePage.js
│   │   │   ├── SearchResultsPage.js
│   │   │   └── ProductPage.js
│   │   └── step_definitions/
│   │       └── product_steps.js
│   ├── support/
│   │   └── e2e.js
│   ├── screenshots/
│   └── videos/
├── .cypress-cucumber-preprocessorrc.json
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```


## Test Evidence

Cypress is configured to generate execution videos and capture screenshots when tests fail.

Evidence is generated in the following directories:

- Videos: `cypress/videos/`
- Screenshots: `cypress/screenshots/`

The execution summary is displayed in the terminal after running the automated tests, including passed and failed scenarios and execution duration.

## Considerations and Limitations

The tests are executed against a live e-commerce website. Results may be affected by:

- Product availability.
- Website updates.
- Dynamic content.
- Network conditions.
- Delivery and location requirements.

