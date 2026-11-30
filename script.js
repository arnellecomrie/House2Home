
/*
========================
LIFELINE | Community Resource Guide
Arnelle Comrie
November 2026
========================
*/

// Find all navigation buttons
const buttons = document.querySelectorAll("nav button");

// Find all website sections
const pages = document.querySelectorAll(".page");

// Navigation function
function showPage(pageName) {

  // Hide every page
  pages.forEach(function(page) {
    page.classList.add("hidden");
  });

  // Show the page that was clicked
  document.getElementById(pageName).classList.remove("hidden");
}

// Listen for navigation button clicks
buttons.forEach(function(button) {

  button.addEventListener("click", function() {

    // Get the page name from the button
    const pageName = button.dataset.page;

    // Switch to that page
    showPage(pageName);
  });

});

// Resource list
const resources = [

  {
    name: "211 Metro Chicago",
    description: "Find food, housing, employment and community support.",
    link: "https://211metrochicago.org/"
  },

  {
    name: "Chicago Food Assistance",
    description: "Search for food banks, food pantries and meal assistance.",
    link: "https://211metrochicago.org/"
  },

  {
    name: "Emergency Shelter",
    description: "Explore emergency shelter assistance in Chicago.",
    link: "https://chicagohomeless.org/need-help/emergency-shelter/"
  },

  {
    name: "Housing Assistance",
    description: "Find housing programs and coordinated entry information.",
    link: "https://allchicago.org/coordinated-entry-system/"
  },

  {
    name: "Employment Support",
    description: "Find community services and employment assistance.",
    link: "https://211metrochicago.org/"
  },

  {
    name: "Community Support",
    description: "Search for additional community services and assistance.",
    link: "https://211metrochicago.org/"
  }

];

// Find the search bar and resource container
const searchInput = document.getElementById("searchInput");
const resourceContainer = document.getElementById("resourceContainer");

// Display resources
function displayResources(resourceList) {

  // Clear the container
  resourceContainer.innerHTML = "";

  // Check if resources were found
  if (resourceList.length === 0) {

    resourceContainer.innerHTML =
      "<p>No resources found. Try another search.</p>";

    return;
  }

  // Loop through the resources
  resourceList.forEach(function(resource) {

    // Create a card
    const card = document.createElement("div");
    card.className = "resource-card";

    // Add information to the card
    card.innerHTML = `
      <h3>${resource.name}</h3>
      <p>${resource.description}</p>
      <a href="${resource.link}" target="_blank" rel="noopener noreferrer">
        Learn More
      </a>
    `;

    // Add the card to the website
    resourceContainer.appendChild(card);

  });

}

// Search function
function searchResources() {

  // Get the search text
  const searchText = searchInput.value.toLowerCase().trim();

  // Find resources that match
  const matchingResources = resources.filter(function(resource) {

    return resource.name.toLowerCase().includes(searchText) ||
           resource.description.toLowerCase().includes(searchText);

  });

  // Display the matching resources
  displayResources(matchingResources);

}

// Listen for typing in the search bar
searchInput.addEventListener("input", searchResources);

// Show all resources when the website opens
displayResources(resources);
