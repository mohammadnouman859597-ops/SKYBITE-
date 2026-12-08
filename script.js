// ==========================================
// SKYBITE 2040 - JAVASCRIPT
// ==========================================

const products = [
  {
    id: 1,
    name: "Orbit Smash Burger",
    category: "Burgers",
    price: 349,
    badge: "BESTSELLER",
    description: "Double smash patty, cheddar, crisp lettuce and house sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 2,
    name: "Neon Margherita",
    category: "Pizza",
    price: 429,
    badge: "WOOD-FIRED",
    description: "San Marzano tomato, creamy mozzarella and fresh basil.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 3,
    name: "Galaxy Power Bowl",
    category: "Bowls",
    price: 319,
    badge: "FRESH PICK",
    description: "Avocado, quinoa, greens and a bright citrus dressing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 4,
    name: "Cosmic Chocolate Tart",
    category: "Desserts",
    price: 229,
    badge: "SWEET SPOT",
    description: "Dark chocolate ganache with a crisp cocoa shell.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 5,
    name: "Blue Orbit Cheeseburger",
    category: "Burgers",
    price: 379,
    badge: "CHEF'S PICK",
    description: "Juicy grilled burger with pickles and signature aioli.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 6,
    name: "Solar Pepperoni Pizza",
    category: "Pizza",
    price: 489,
    badge: "CUSTOMER LOVE",
    description: "Stone-baked crust, pepperoni and bubbling mozzarella.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 7,
    name: "Terra Buddha Bowl",
    category: "Bowls",
    price: 299,
    badge: "PLANT POWER",
    description: "Roasted vegetables, grains, seeds and tahini drizzle.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 8,
    name: "Moonlight Pancakes",
    category: "Desserts",
    price: 259,
    badge: "JUST DESSERTS",
    description: "Fluffy pancakes, berries and a maple finish.",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700&auto=format&fit=crop&q=85"
  }
];

let cart = {};
let activeCategory = "All";
let trackingInterval = null;
let toastTimeout = null;
let selectedRating = 0;
let authMode = "signup";

// ==========================================
// ELEMENTS
// ==========================================

const foodGrid = document.getElementById("foodGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const drawerCount = document.getElementById("drawerCount");
const subtotal = document.getElementById("subtotal");
const toast = document.getElementById("toast");

const money = value =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);


// ==========================================
// DISPLAY FOOD PRODUCTS
// ==========================================

function renderProducts() {

  const term = document.getElementById("searchInput")
    .value.trim().toLowerCase();

  const filtered = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term)
    )
  );

  foodGrid.innerHTML = filtered.map(p => `
    <article class="food-card">

      <div class="food-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="food-badge">${p.badge}</span>
      </div>

      <div class="food-info">

        <h3>${p.name}</h3>

        <p>${p.description}</p>

        <div class="food-bottom">

          <span class="food-price">${money(p.price)}</span>

          <button class="add-button"
            data-add="${p.id}">
            +
          </button>

        </div>

      </div>
    </article>
  `).join("");

  document.getElementById("emptyState").hidden =
    filtered.length !== 0;
}


// ==========================================
// ADD TO CART
// ==========================================

function addToCart(id) {

  cart[id] = (cart[id] || 0) + 1;

  renderCart();

  showToast(
    `${products.find(p => p.id === id).name} added to your sky-bag`
  );
}


// ==========================================
// CHANGE QUANTITY
// ==========================================

function changeQuantity(id, delta) {

  cart[id] = (cart[id] || 0) + delta;

  if (cart[id] <= 0) {
    delete cart[id];
  }

  renderCart();
}


// ==========================================
// DISPLAY CART
// ==========================================

function renderCart() {

  const entries = Object.entries(cart);

  const count = entries.reduce(
    (sum, [, qty]) => sum + qty, 0
  );

  const total = entries.reduce(
    (sum, [id, qty]) =>
      sum + products.find(p => p.id === Number(id)).price * qty,
    0
  );

  cartCount.textContent = count;
  drawerCount.textContent = `(${count})`;
  subtotal.textContent = money(total);

  if (!entries.length) {

    cartItems.innerHTML = `
      <div class="cart-empty">
        <span>✧</span>
        <h3>Your bag is taking a breather.</h3>
        <p>Add something delicious from the menu.</p>
      </div>
    `;

    return;
  }

  cartItems.innerHTML = entries.map(([id, qty]) => {

    const p = products.find(item => item.id === Number(id));

    return `
      <div class="cart-row">

        <img class="cart-thumb" src="${p.image}" alt="">

        <div>

          <h4>${p.name}</h4>

          <small>${money(p.price)} each</small>

          <div class="quantity">

            <button data-change="${id}" data-delta="-1">
              −
            </button>

            <span>${qty}</span>

            <button data-change="${id}" data-delta="1">
              +
            </button>

          </div>

        </div>

        <span class="cart-row-total">
          ${money(p.price * qty)}
        </span>

      </div>
    `;

  }).join("");
}


// ==========================================
// OPEN AND CLOSE CART
// ==========================================

function openCart() {

  cartDrawer.classList.add("open");
  overlay.classList.add("open");

  cartDrawer.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

function closeCart() {

  cartDrawer.classList.remove("open");
  overlay.classList.remove("open");

  cartDrawer.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}


// ==========================================
// NOTIFICATION
// ==========================================

function showToast(message) {

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}


// ==========================================
// CHECKOUT
// ==========================================

function checkout() {

  const entries = Object.entries(cart);

  if (!entries.length) {

    showToast("Your sky-bag is empty!");

    return;
  }

  const count = entries.reduce(
    (sum, [, qty]) => sum + qty, 0
  );

  const total = entries.reduce(
    (sum, [id, qty]) =>
      sum + products.find(p => p.id === Number(id)).price * qty,
    0
  );

  document.getElementById("orderSummary").textContent =
    `Demo order confirmed: ${count} items · ${money(total)}. Your kitchen is preparing your meal.`;

  document.getElementById("deliveryReview").hidden = true;

  document.getElementById("doneButton").hidden = false;

  cart = {};

  renderCart();

  closeCart();

  document.getElementById("orderModal").classList.add("open");

  startTracking();
}


// ==========================================
// DRONE TRACKING
// ==========================================

function startTracking() {

  clearInterval(trackingInterval);

  let progress = 8;

  const bar = document.getElementById("progressBar");

  const drone = document.querySelector(".flight-drone");

  const eta = document.getElementById("eta");

  const status = document.getElementById("trackingStatus");

  const stages = [

    { at: 8, text: "Your drone is preparing for launch..." },

    { at: 30, text: "Order collected. Drone is taking off!" },

    { at: 60, text: "Cruising through the smart sky lanes..." },

    { at: 88, text: "Almost there. Your drop point is in sight." },

    { at: 100, text: "Arrived! Your meal is ready for collection." }

  ];

  function update() {

    const stage = [...stages]
      .reverse()
      .find(s => progress >= s.at);

    bar.style.width = progress + "%";

    drone.style.left = `calc(${progress}% - 10px)`;

    eta.textContent =
      progress >= 100 ? "ARRIVED" : "18 MIN";

    status.textContent = stage.text;

    if (progress >= 100) {

      clearInterval(trackingInterval);

      document.getElementById("deliveryReview").hidden = false;

      document.getElementById("doneButton").hidden = true;

      status.textContent =
        "Delivery complete. You can now leave a review below.";

      return;
    }

    progress = Math.min(100, progress + 4);
  }

  update();

  trackingInterval = setInterval(update, 1100);
}


// ==========================================
// CUSTOMER REVIEWS
// ==========================================

function loadReviews() {

  const reviews = JSON.parse(
    localStorage.getItem("skybiteReviews") || "[]"
  );

  const list = document.getElementById("reviewList");

  if (!reviews.length) {

    list.innerHTML = `
      <p class="review-empty">
        No reviews yet. Complete a demo delivery to leave the first review.
      </p>
    `;

    return;
  }

  list.innerHTML = reviews.slice().reverse().map(r => `

    <article class="review-card">

      <h3>${escapeHTML(r.name)}</h3>

      <div class="review-stars">
        ${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}
      </div>

      <p>${escapeHTML(r.text)}</p>

      <div class="review-meta">
        ${escapeHTML(r.date)} · Verified demo delivery
      </div>

    </article>

  `).join("");
}


// Prevent HTML from being entered through reviews

function escapeHTML(value) {

  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));

}


// ==========================================
// STAR RATINGS
// ==========================================

function setRating(value) {

  selectedRating = value;

  document.querySelectorAll("[data-rating]").forEach(button => {

    button.classList.toggle(
      "selected",
      Number(button.dataset.rating) <= value
    );

  });
}


// ==========================================
// LOGIN AND SIGNUP
// ==========================================

function openAccount() {

  const saved = JSON.parse(
    localStorage.getItem("skybiteDemoUser") || "null"
  );

  document.getElementById("accountModal").classList.add("open");

  if (saved) {

    document.getElementById("accountTitle").textContent =
      `Hello, ${saved.name}!`;

    document.getElementById("authForm").hidden = true;

    document.getElementById("signOutButton").hidden = false;

    document.querySelector(".auth-tabs").hidden = true;

    document.querySelector(".auth-note").textContent =
      "You are signed in for this browser demo.";

  } else {

    document.getElementById("accountTitle").textContent =
      "Welcome aboard.";

    document.getElementById("authForm").hidden = false;

    document.getElementById("signOutButton").hidden = true;

    document.querySelector(".auth-tabs").hidden = false;

    setAuthMode("signup");
  }
}


function closeAccount() {

  document.getElementById("accountModal").classList.remove("open");

}


function setAuthMode(mode) {

  authMode = mode;

  document.querySelectorAll("[data-auth-tab]").forEach(button => {

    button.classList.toggle(
      "active",
      button.dataset.authTab === mode
    );

  });

  document.getElementById("nameField").hidden =
    mode === "login";

  document.getElementById("accountName").required =
    mode === "signup";

  document.getElementById("accountPassword").autocomplete =
    mode === "signup" ? "new-password" : "current-password";

  document.getElementById("authSubmit").textContent =
    mode === "signup" ? "Create demo account" : "Log in to demo";
}


// ==========================================
// EVENT LISTENERS
// ==========================================


// Food categories

document.getElementById("categories").addEventListener("click", e => {

  const button = e.target.closest("[data-category]");

  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".category").forEach(b => {

    b.classList.toggle("active", b === button);

  });

  renderProducts();

});


// Add food

foodGrid.addEventListener("click", e => {

  const button = e.target.closest("[data-add]");

  if (button) {
    addToCart(Number(button.dataset.add));
  }

});


// Change quantity

cartItems.addEventListener("click", e => {

  const button = e.target.closest("[data-change]");

  if (button) {

    changeQuantity(
      Number(button.dataset.change),
      Number(button.dataset.delta)
    );

  }

});


// Search

document.getElementById("searchInput")
  .addEventListener("input", renderProducts);


// Cart buttons

document.getElementById("cartButton")
  .addEventListener("click", openCart);

document.getElementById("closeCart")
  .addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);


// Checkout

document.getElementById("checkoutButton")
  .addEventListener("click", checkout);


// Order modal

document.getElementById("closeModal").addEventListener("click", () => {

  clearInterval(trackingInterval);

  document.getElementById("orderModal").classList.remove("open");

});

document.getElementById("doneButton").addEventListener("click", () => {

  clearInterval(trackingInterval);

  document.getElementById("orderModal").classList.remove("open");

});


// Mobile menu

document.getElementById("menuToggle").addEventListener("click", () => {

  document.getElementById("mainNav").classList.toggle("open");

});

document.querySelectorAll(".main-nav a").forEach(a => {

  a.addEventListener("click", () => {

    document.getElementById("mainNav").classList.remove("open");

  });

});


// Keyboard escape

document.addEventListener("keydown", e => {

  if (e.key === "Escape") {

    closeCart();

    closeAccount();

    document.getElementById("orderModal").classList.remove("open");

  }

});


// ==========================================
// LOGIN / SIGNUP EVENTS
// ==========================================

document.getElementById("accountButton")
  .addEventListener("click", openAccount);

document.getElementById("closeAccount")
  .addEventListener("click", closeAccount);

document.getElementById("accountModal")
  .addEventListener("click", e => {

    if (e.target.id === "accountModal") {
      closeAccount();
    }

  });


document.querySelectorAll("[data-auth-tab]").forEach(button => {

  button.addEventListener("click", () => {

    setAuthMode(button.dataset.authTab);

  });

});


// Signup and login form

document.getElementById("authForm")
  .addEventListener("submit", e => {

    e.preventDefault();

    const email = document.getElementById("accountEmail")
      .value.trim().toLowerCase();

    const name = document.getElementById("accountName")
      .value.trim();

    const password = document.getElementById("accountPassword").value;

    if (password.length < 6) {

      showToast("Use at least 6 characters for the demo password.");

      return;
    }

    const saved = JSON.parse(
      localStorage.getItem("skybiteDemoUser") || "null"
    );

    if (authMode === "login") {

      if (!saved || saved.email !== email) {

        showToast("No demo profile found. Please sign up first.");

        return;
      }

      document.getElementById("accountTitle").textContent =
        `Hello, ${saved.name}!`;

    } else {

      if (!name) {

        showToast("Please enter your name.");

        return;
      }

      localStorage.setItem(
        "skybiteDemoUser",
        JSON.stringify({ name, email })
      );

      document.getElementById("accountTitle").textContent =
        `Welcome, ${name}!`;

    }

    document.getElementById("authForm").hidden = true;

    document.querySelector(".auth-tabs").hidden = true;

    document.getElementById("signOutButton").hidden = false;

    document.querySelector(".auth-note").textContent =
      "You are signed in for this browser demo. This is not a secure customer account.";

    showToast("Demo sign-in successful!");

  });


// Sign out

document.getElementById("signOutButton")
  .addEventListener("click", () => {

    localStorage.removeItem("skybiteDemoUser");

    document.getElementById("authForm").reset();

    document.getElementById("authForm").hidden = false;

    document.querySelector(".auth-tabs").hidden = false;

    document.getElementById("signOutButton").hidden = true;

    document.querySelector(".auth-note").textContent =
      "Demo only: this prototype does not create secure accounts.";

    setAuthMode("signup");

    document.getElementById("accountTitle").textContent =
      "Welcome aboard.";

    showToast("Signed out of the demo profile.");

  });


// ==========================================
// CUSTOMER REVIEW SUBMISSION
// ==========================================

document.querySelectorAll("[data-rating]").forEach(button => {

  button.addEventListener("click", () => {

    setRating(Number(button.dataset.rating));

  });

});


document.getElementById("reviewForm")
  .addEventListener("submit", e => {

    e.preventDefault();

    if (!selectedRating) {

      showToast("Please choose a star rating first.");

      return;
    }

    const saved = JSON.parse(
      localStorage.getItem("skybiteDemoUser") || "null"
    );

    const reviews = JSON.parse(
      localStorage.getItem("skybiteReviews") || "[]"
    );

    reviews.push({

      name: saved?.name || "Sky customer",

      rating: selectedRating,

      text: document.getElementById("reviewText").value.trim(),

      date: new Date().toLocaleDateString("en-IN")

    });

    localStorage.setItem(
      "skybiteReviews",
      JSON.stringify(reviews)
    );

    document.getElementById("reviewForm").reset();

    setRating(0);

    document.getElementById("deliveryReview").innerHTML = `
      <div class="eyebrow">THANK YOU</div>
      <h3>Your review has been added to the community wall.</h3>
    `;

    document.getElementById("doneButton").hidden = false;

    loadReviews();

    showToast("Thanks for reviewing SKYBITE!");

  });


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

renderProducts();

renderCart();

loadReviews();