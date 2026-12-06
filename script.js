const form = document.getElementById("memoryForm");
const memoryList = document.getElementById("memoryList");
const countrySelect = document.getElementById("country");

// gettin the most recent saved memories
const manager = new MemoryManager(localStorage);
let memories = manager.getMemories();

// showing the memeories tht weere saved 
function showMemories() {
  memoryList.innerHTML = "";

  memories.forEach(function (item, index) {
    const country = document.getElementById("filterCountry").value;

    // only show selected country
    if (country !== "all" && item.country !== country) {
      return;
    }
    const card = document.createElement("div");
    card.className = "memory-card";

    const title = document.createElement("h3");
    title.textContent = item.country + " - " + item.place;

    const description = document.createElement("p");
    description.textContent = item.memory;

    card.appendChild(title);
    card.appendChild(description);

    // button 4 deleting mem
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete Memory";

    deleteButton.addEventListener("click", function () {
      // confirm b4 deleting mem
      if (!confirm("Are you sure you want to delete this memory?")) {
        return;
      }

      if (manager.deleteMemory(index)) {
        memories = manager.getMemories();
        showMemories();
      }
    });

    card.appendChild(deleteButton);
    memoryList.appendChild(card);
  });
}

// to save the new memory
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const country = countrySelect.value;
  const place = document.getElementById("place").value.trim();
  const memory = document.getElementById("memory").value.trim();

  if (!country || !place || !memory) {
    alert("Please complete all fields!");
    return;
  }

  memories.push({
    country: country,
    place: place,
    memory: memory,
  });

  manager.saveMemories(memories);

  showMemories();
  form.reset();
});

// the heart buttons to be able to select the country 
document.querySelectorAll(".countries .heart").forEach(function (button) {
  button.addEventListener("click", function () {
    countrySelect.value = button.dataset.country;
    countrySelect.scrollIntoView({ behavior: "smooth" });
  });
});


showMemories();

// updates mem when country changes
document.getElementById("filterCountry")
  .addEventListener("change", showMemories);


// saved restaurants
const restaurantForm = document.getElementById("restaurantForm");
const restaurantList = document.getElementById("restaurantList");

let restaurants = JSON.parse(localStorage.getItem("restaurants") || "[]");

// show saved restaurants
function showRestaurants() {
  restaurantList.innerHTML = "";

  restaurants.forEach(function (item, index) {
    const card = document.createElement("div");
    card.className = "memory-card";

    const title = document.createElement("h3");
    title.textContent = item.name;

    const details = document.createElement("p");
    details.textContent = item.country;

    const dish = document.createElement("p");
    dish.textContent = "Favorite Dish: " + (item.dish || "Not added");

    const button = document.createElement("button");
    button.textContent = "Delete Restaurant";

    button.addEventListener("click", function () {
      if (confirm("Delete this restaurant?")) {
        restaurants.splice(index, 1);
        localStorage.setItem("restaurants", JSON.stringify(restaurants));
        showRestaurants();
      }
    });

    card.appendChild(title);
    card.appendChild(details);
    card.appendChild(dish);
    card.appendChild(button);
    restaurantList.appendChild(card);
  });
}

// save new restaurant
restaurantForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const country = document.getElementById("restaurantCountry").value;
  const name = document.getElementById("restaurantName").value.trim();
  const dish = document.getElementById("favoriteDish").value.trim();

  if (!country || !name) {
    alert("Please enter a country and restaurant name!");
    return;
  }

  restaurants.push({ country, name, dish });

  localStorage.setItem("restaurants", JSON.stringify(restaurants));

  showRestaurants();
  restaurantForm.reset();
});

showRestaurants();
