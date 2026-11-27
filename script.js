const menuItems = [
  {
    name: "Green Goddess Bowl",
    category: "Veg",
    price: 13,
    description: "Herby grains, avocado, crunchy greens and a bright lemon dressing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    alt: "Fresh green salad bowl"
  },
  {
    name: "Sunday Roast Chicken",
    category: "Non-Veg",
    price: 18,
    description: "Golden roast chicken, buttery potatoes and seasonal garden veg.",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80",
    alt: "Roast chicken with fresh sides"
  },
  {
    name: "Roasted Tomato Toast",
    category: "Veg",
    price: 11,
    description: "Slow-roasted tomatoes, whipped ricotta and basil on sourdough.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    alt: "Toast with fresh toppings"
  },
  {
    name: "Citrus Salmon Plate",
    category: "Non-Veg",
    price: 19,
    description: "Pan-seared salmon, citrusy greens and a spoonful of herby yoghurt.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
    alt: "Salmon plated with vegetables"
  },
  {
    name: "Little Lemon Tart",
    category: "Desserts",
    price: 8,
    description: "Silky lemon curd in a crisp pastry shell, finished with fresh berries.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80",
    alt: "Lemon tart with berries"
  },
  {
    name: "Chocolate Cloud Cake",
    category: "Desserts",
    price: 9,
    description: "Rich, soft-centered chocolate cake with a little sea salt.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    alt: "Chocolate layer cake"
  },
  {
    name: "Crispy Cauliflower Tacos",
    category: "Veg",
    price: 14,
    description: "Smoky cauliflower, crunchy slaw and creamy lime sauce in warm tortillas.",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80",
    alt: "Tacos filled with colourful vegetables"
  },
  {
    name: "Strawberry Shortcake",
    category: "Desserts",
    price: 8,
    description: "Fluffy vanilla sponge, ripe strawberries and a cloud of fresh cream.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
    alt: "Strawberry shortcake with cream"
  }
];

const menuGrid = document.querySelector("#menu-grid");
const cartCount = document.querySelector("#cart-count");
let basketCount = 0;

function renderMenu(category = "All") {
  const visibleItems = category === "All"
    ? menuItems
    : menuItems.filter((item) => item.category === category);

  menuGrid.innerHTML = visibleItems.map((item) => `
    <article class="menu-card">
      <img src="${item.image}" alt="${item.alt}" loading="lazy">
      <div class="card-body">
        <div class="card-top">
          <h3>${item.name}</h3>
          <span class="price">$${item.price}</span>
        </div>
        <p>${item.description}</p>
        <div class="card-bottom">
          <span class="category-tag">${item.category}</span>
          <button class="add-button" type="button" aria-label="Add ${item.name} to basket">+ Add to basket</button>
        </div>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((filter) => {
      filter.classList.remove("active");
      filter.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderMenu(button.dataset.filter);
  });
});

menuGrid.addEventListener("click", (event) => {
  if (event.target.closest(".add-button")) {
    basketCount += 1;
    cartCount.textContent = basketCount;
  }
});

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
  }
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  document.querySelector("#form-message").textContent = "Thanks for your message! We’ll be in touch soon.";
  form.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderMenu();
