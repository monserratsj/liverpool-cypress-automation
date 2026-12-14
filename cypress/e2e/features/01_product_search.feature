
@smoke @search
Feature: Product search

  Scenario: Successfully search for a laptop
    Given I open the Liverpool website
    When I search for "laptop"
    Then I should see search results related to "laptop"
    And I should see product cards
