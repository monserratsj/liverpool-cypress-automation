
class BasePage {

  visit(path = '/') {
    cy.visit(path);
  }

  getElement(selector) {
    return cy.get(selector);
  }

  click(selector) {
    this.getElement(selector)
      .should('be.visible')
      .click();
  }

  type(selector, text) {
    this.getElement(selector)
      .should('be.visible')
      .clear()
      .type(text);
  }

  verifyVisible(selector) {
    this.getElement(selector)
      .should('be.visible');
  }

}

export default BasePage;
