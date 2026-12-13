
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


const canvas = document.getElementById("homelessChart");
const selector = document.getElementById("dataSelector");
const description = document.getElementById("chartDescription");

const datasets = {
  housing: {
    labels: ["Sheltered", "Unsheltered"],
    values: [74.9, 25.1],
    title: "Housing Status (%)",
    description:
      "74.9% of people counted were in shelters, while 25.1% were in unsheltered locations."
  },

  age: {
    labels: [
      "Under 18",
      "18–24",
      "25–34",
      "35–44",
      "45–54",
      "55–64",
      "Over 65"
    ],
    values: [19.5, 8.1, 17.8, 19.5, 14.9, 14.0, 6.1],
    title: "Age Distribution (%)",
    description:
      "People under 18 and those aged 35–44 each represented 19.5% of the total population."
  },

  race: {
    labels: [
      "Black",
      "Hispanic/Latino (no race reported)",
      "Hispanic/Latino (race reported)",
      "White",
      "Asian",
      "Multiple races",
      "AIAN",
      "NHOPI"
    ],
    values: [66.1, 18.5, 1.3, 12.1, 1.0, 0.5, 0.4, 0.1],
    title: "Race & Ethnicity (%)",
    description:
      "Black or African American people (non-Hispanic/Latina/o/e) represented 66.1% of the population counted."
  },

  sex: {
    labels: ["Male", "Female"],
    values: [61.5, 38.5],
    title: "Sex at Birth (%)",
    description:
      "The report recorded 61.5% male and 38.5% female sex-at-birth responses. This is not the same measurement as gender identity."
  }
};

let homelessChart;

function updateChart(category) {
  const data = datasets[category];

  if (homelessChart) {
    homelessChart.destroy();
  }

  homelessChart = new Chart(canvas, {
    type: "bar",

    data: {
      labels: data.labels,
      datasets: [{
        label: data.title,
        data: data.values,
        backgroundColor: "#2586a6",
        hoverBackgroundColor: "#174e67",
        borderRadius: 6,
        maxBarThickness: 55
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      indexAxis: "y",

      plugins: {
        legend: {
          display: false
        },

        title: {
          display: true,
          text: data.title,
          color: "#ADC698",
          font: {
            size: 15
          }
        },

        tooltip: {
          callbacks: {
            label: function(context) {
              return context.raw + "%";
            }
          }
        }
      },

      scales: {
        x: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: value => value + "%"
          },
          grid: {
            color: "#edf0f2"
          }
        },

        y: {
          grid: {
            display: false
          }
        }
      }
    }
  });

  description.textContent = data.description;
}

// Initial chart
updateChart("housing");

// Update when visitor changes category
selector.addEventListener("change", function() {
  updateChart(this.value);
});

