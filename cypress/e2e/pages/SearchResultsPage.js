
import BasePage from './BasePage';

class SearchResultsPage extends BasePage {

  selectors = {
    productCards: 'img[data-testid$="-image-slider-image-0"]'
  };

  verifySearchResults(productName) {
    cy.location('search', { timeout: 20000 })
      .should('include', `s=${encodeURIComponent(productName)}`);

    cy.contains(productName, {
      matchCase: false,
      timeout: 20000
    }).should('be.visible');
  }

  verifyProductCards() {
    cy.get(this.selectors.productCards, { timeout: 20000 })
      .filter(':visible')
      .should('have.length.greaterThan', 0);
  }

  openFirstProduct() {
    cy.get(this.selectors.productCards, { timeout: 20000 })
      .filter(':visible')
      .first()
      .scrollIntoView()
      .should('be.visible')
      .click();
  }

}

export default SearchResultsPage;
