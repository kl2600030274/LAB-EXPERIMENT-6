
const loadBtn = document.getElementById("loadBtn");
const restaurantList = document.getElementById("restaurantList");

// Function to fetch restaurant details
async function loadRestaurants() {

    try {
        restaurantList.innerHTML = "<p>Loading restaurants...</p>";

        // Fetch data from JSON file
        const response = await fetch("restaurants.json");

        // Check response status
        if (!response.ok) {
            throw new Error("Failed to load restaurant data");
        }

        // Convert response into JSON
        const restaurants = await response.json();

        // Clear previous content
        restaurantList.innerHTML = "";

        // Display restaurant details
        restaurants.forEach(restaurant => {

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${restaurant.name}</h3>
                <p><strong>Category:</strong>
                ${restaurant.category}</p>
                <p><strong>Location:</strong>
                ${restaurant.location}</p>
            `;

            restaurantList.appendChild(card);
        });

    } catch (error) {

        restaurantList.innerHTML =
            "<p>Unable to load restaurants. Please try again.</p>";

        console.error("Error:", error);
    }
}

// Button click event
loadBtn.addEventListener("click", loadRestaurants);
