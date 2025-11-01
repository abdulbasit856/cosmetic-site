document.querySelector(".fa-search").addEventListener("click", () => {
  const query = document.querySelector(".search-box input").value.trim();
  if (query) {
    alert("Searching for: " + query);
  }
});

// Example click actions
document.querySelector(".profile-icon").addEventListener("click", () => {
  alert("Profile page coming soon!");
});

document.querySelector(".cart-icon").addEventListener("click", () => {
  alert("Your shopping bag is empty!");
});
