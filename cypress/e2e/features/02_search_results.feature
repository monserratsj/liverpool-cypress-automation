
@regression @product
Feature: Product details navigation

  Scenario: Open a product from search results
    Given I open the Liverpool website
    When I search for "audifonos"
    And I open the first product from the results
    Then I should see the product details
