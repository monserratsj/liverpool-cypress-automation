
import BasePage from './BasePage';

class ProductPage extends BasePage {

  selectors = {
    productTitle: 'h1',
    productPrice: '.a-product__paragraphDiscountPrice, .a-product__paragraphRegularPrice',
    addToCartButton: 'button'
  };

  verifyProductDetails() {
    this.verifyVisible(this.selectors.productTitle);
  }

  verifyProductPrice() {
    cy.contains(/^\$\s*\d[\d,]*(\.\d{2})?$/, {
      timeout: 20000
    })
      .should('be.visible');
  }

addToCart() {
  cy.contains('button', /Agregar a mi bolsa/i, {
    timeout: 20000
  })
    .should('be.visible')
    .and('be.enabled')
    .scrollIntoView();

  cy.wait(1000);

  cy.contains('button', /Agregar a mi bolsa/i)
    .should('be.visible')
    .click({ force: true });
}
  verifyCartConfirmation() {
    cy.contains(
      /agregado|añadido|se agregó/i,
      { timeout: 15000 }
    ).should('be.visible');
  }

}


export default ProductPage;
