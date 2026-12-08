// ---------- Open now badge (home page) ----------
const openBadge = document.getElementById("open-badge");
if (openBadge) {
  const hour = new Date().getHours();
  const isOpen = hour >= 7 && hour < 22; // open 7 AM to 10 PM
  openBadge.textContent = isOpen
    ? "We're open now"
    : "Closed right now. We open at 7 AM.";
  openBadge.classList.add(isOpen ? "open" : "closed");
}

// ---------- Testimonials (home page) ----------
const quotes = [
  {
    text: "The masala chai is the best thing I drink before work.",
    name: "Priya, office worker",
  },
  {
    text: "We order 20 cups for our team every Friday. Always hot, always on time.",
    name: "Arjun, team lead",
  },
  {
    text: "Good place to study over a filter coffee.",
    name: "Meera, college student",
  },
];
const quoteText = document.getElementById("quote-text");
const quoteName = document.getElementById("quote-name");
const nextQuoteBtn = document.getElementById("next-quote");
let quoteIndex = 0;

if (nextQuoteBtn) {
  nextQuoteBtn.addEventListener("click", function () {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quoteText.textContent = '"' + quotes[quoteIndex].text + '"';
    quoteName.textContent = "- " + quotes[quoteIndex].name;
  });
}

// ---------- Menu filter buttons (menu page) ----------
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const category = button.dataset.filter;

    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    menuItems.forEach(function (item) {
      const show = category === "all" || item.dataset.category === category;
      item.style.display = show ? "flex" : "none";
    });
  });
});

// ---------- Practice order (menu page) ----------
const addButtons = document.querySelectorAll(".add-btn");
const orderSummary = document.getElementById("order-summary");
const orderTotal = document.getElementById("order-total");
const clearOrderBtn = document.getElementById("clear-order");

let order = {}; // example: { "Masala chai": { price: 15, qty: 2 } }

function renderOrder() {
  const names = Object.keys(order);

  if (names.length === 0) {
    orderSummary.textContent = "Nothing yet";
    orderTotal.textContent = "0";
    return;
  }

  let total = 0;
  const parts = [];

  names.forEach(function (name) {
    const item = order[name];
    total += item.price * item.qty;
    parts.push(item.qty + " x " + name);
  });

  orderSummary.textContent = parts.join(", ");
  orderTotal.textContent = total;
}

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    if (order[name]) {
      order[name].qty += 1;
    } else {
      order[name] = { price: price, qty: 1 };
    }
    renderOrder();
  });
});

if (clearOrderBtn) {
  clearOrderBtn.addEventListener("click", function () {
    order = {};
    renderOrder();
  });
}

// ---------- Bulk order enquiry (contact page) ----------
const RATE_PER_CUP = 12;
const form = document.getElementById("enquiry-form");

if (form) {
  const quantityInput = document.getElementById("quantity");
  const totalText = document.getElementById("estimated-total");
  const result = document.getElementById("form-result");

  quantityInput.addEventListener("input", function () {
    const cups = parseInt(quantityInput.value, 10);
    if (isNaN(cups) || cups < 10) {
      totalText.textContent = "The minimum bulk order is 10 cups.";
    } else {
      totalText.textContent = "Estimated total: ₹" + cups * RATE_PER_CUP;
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const cups = parseInt(quantityInput.value, 10);

    if (name === "") {
      result.textContent = "Please enter your name.";
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      result.textContent = "Please enter a 10-digit phone number.";
      return;
    }
    if (isNaN(cups) || cups < 10) {
      result.textContent = "Bulk orders start at 10 cups.";
      return;
    }

    result.textContent =
      "Thanks, " + name + ". We will call you about " + cups + " cups.";
    form.reset();
    totalText.textContent = "";
  });
}
