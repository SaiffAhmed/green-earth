document.addEventListener("DOMContentLoaded", () => {
  const loadPlants = () => {
    fetch("https://openapi.programming-hero.com/api/plants")
      .then(res => res.json())
      .then((json) => {
        console.log("API Response:", json); 
        if (json.status && Array.isArray(json.data)) {
          displayPlants(json.data);
        } else {
          console.error("Unexpected API response structure:", json);
        }
      })
      .catch(error => {
        console.error("Error fetching plant data:", error);
      });
  };

  const displayPlants = (plants) => {
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";

    for (let plant of plants) {
      const btnDiv = document.createElement("div");
      btnDiv.innerHTML = ` 
        <button class="btn bg-green-600 text-white w-full">
          <i class="fa-solid fa-book-open mr-2"></i> ${plant.name}
        </button>
      `;
      levelContainer.appendChild(btnDiv);
    }
  };

  loadPlants(); 
});
