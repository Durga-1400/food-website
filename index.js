const baseUrl = "https://api.edamam.com/api/recipes/v2?type=public&q=";
const apikey = "973144972aac37ac8530c9f11d399f50";
const app_id = "14caa76e";
const userld = "Durga00";

async function fetchRecipes() {
  const query = document.getElementById("searchInput").value || "chicken,pasta,salad";
  const response = await fetch(`${baseUrl}${query}&app_id=${app_id}&app_key=${apikey}`, {
    headers: {
      "Edamam-Account-User": userld
    }
  });

  const data = await response.json();
  displayRecipes(data.hits);
}

function displayRecipes(recipes) {
  const container = document.getElementById("recipesContainer");
  const detailView = document.getElementById("recipeDetail");
  container.innerHTML = "";
  detailView.style.display = "none";
  container.style.display = "grid";

  recipes.forEach(item => {
    const recipe = item.recipe;
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.label}">
      <div class="recipe-info">
        <h3>${recipe.label}</h3>
        <p><strong>Calories:</strong> ${recipe.calories.toFixed(0)}</p>
        <a style="color:#ff6f61; cursor:pointer;">View Full Recipe →</a>
      </div>
    `;

    card.querySelector("a").addEventListener("click", () => {
      showDetail(recipe);
    });

    container.appendChild(card);
  });
}

function showDetail(recipe) {
  const container = document.getElementById("recipesContainer");
  const detailView = document.getElementById("recipeDetail");

  container.style.display = "none";
  detailView.style.display = "block";

  let protein = recipe.totalNutrients.PROCNT
    ? recipe.totalNutrients.PROCNT.quantity.toFixed(1) + " " + recipe.totalNutrients.PROCNT.unit
    : "N/A";

  let ingredientsList = recipe.ingredientLines.map(line => `<li>${line}</li>`).join("");

  detailView.innerHTML = `
    <img src="${recipe.image}" alt="${recipe.label}" />
    <h2>${recipe.label}</h2>
    <p><strong>Calories:</strong> ${recipe.calories.toFixed(0)}</p>
    <p><strong>Protein:</strong> ${protein}</p>
    <p><strong>Cuisine Type:</strong> ${recipe.cuisineType.join(", ")}</p>
    <h3>Ingredients:</h3>
    <ul>${ingredientsList}</ul>
    <button class="back-btn" onclick="fetchRecipes()">← Back to Recipes</button>
  `;
}

window.onload = fetchRecipes;
