
@smoke @cart
Feature: Shopping cart functionality

  Scenario: Successfully add a product to the shopping cart
    Given I open the Liverpool website
    When I search for "videojuego"
    And I open the first product from the results
    And I add the product to the cart
    Then the website should confirm the cart action
