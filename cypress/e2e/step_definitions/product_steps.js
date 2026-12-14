
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

import HomePage from '../pages/HomePage';
import SearchResultsPage from '../pages/SearchResultsPage';
import ProductPage from '../pages/ProductPage';

const homePage = new HomePage();
const searchResultsPage = new SearchResultsPage();
const productPage = new ProductPage();

// Navigation
Given('I open the Liverpool website', () => {
  homePage.open();
});

// Product search
When('I search for {string}', (productName) => {
  homePage.searchProduct(productName);
});

// Search results validation
Then('I should see search results related to {string}', (productName) => {
  searchResultsPage.verifySearchResults(productName);
});

Then('I should see product cards', () => {
  searchResultsPage.verifyProductCards();
});

// Product navigation
When('I open the first product from the results', () => {
  searchResultsPage.openFirstProduct();
});

// Product details validation
Then('I should see the product details', () => {
  productPage.verifyProductDetails();
});

// Price validation
Then('the product price should be visible', () => {
  productPage.verifyProductPrice();
});

// Shopping cart
When('I add the product to the cart', () => {
  productPage.addToCart();
});

Then('the website should confirm the cart action', () => {
  productPage.verifyCartConfirmation();
});


