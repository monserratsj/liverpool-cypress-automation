
import BasePage from './BasePage';

class HomePage extends BasePage {

  selectors = {
    searchInput: 'input[data-testid$="-header-search-input"]',
    activeSearchInput: 'input[data-testid="search-bar-input"]'
  };

  open() {
    this.visit('/');
  }

  searchProduct(productName) {

    // Open the search interface
    cy.get(this.selectors.searchInput, { timeout: 20000 })
      .filter(':visible')
      .first()
      .should('be.visible')
      .click();

    // Enter the product in the active search input
    cy.get(this.selectors.activeSearchInput, { timeout: 15000 })
      .should('be.visible')
      .clear();

    cy.get(this.selectors.activeSearchInput)
      .type(`${productName}{enter}`);
  }

}

export default HomePage;
