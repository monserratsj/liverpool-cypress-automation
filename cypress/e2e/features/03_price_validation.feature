
@regression @price
Feature: Product price validation

  Scenario: Verify the price of a television
    Given I open the Liverpool website
    When I search for "television"
    And I open the first product from the results
    Then I should see the product details
    And the product price should be visible
