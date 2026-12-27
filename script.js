const WHATSAPP_NUMBER = "9196758 72536";
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/122zJaPhNSJ2gxkUo_fmIsaBidwayDUTfv1weLvK3a9s/gviz/tq?tqx=out:csv&headers=1";
// Menu: one category per line, written as  Category:veg:Name~price~description|Name~price
let foods = `
Coolers:veg:Fresh Lime (Water/Soda)~69|Spicy Mango Mint~99|Blue Curacao~99|Watermelon Soda~99|Virgin Mojito~99|Blueberry Soda~99|Coffee (Hot)~49|Coffee (Cold)~99
Shakes:veg:Banana Shake~109|Vanilla Shake~109|Butterscotch Shake~139|Chocolate Shake~139|KitKat Shake~139|Strawberry Shake~139|Oreo Shake~139
French Fries:veg:Classic Fries~69|Peri Peri Fries~119|Cheesy Fries~119|Mexican Fries~119
Burgers:veg:Aloo Tikki Burger~40|Cheesy Burger~65|Paneer Peri Peri Burger~99
Veg Kathi Roll:veg:Aloo Roll (Single)~50|Aloo Roll (Double)~70|Aloo Cheese Roll (Single)~70|Aloo Cheese Roll (Double)~90|Veggie Roll (Single)~60|Veggie Roll (Double)~80|Veggie Cheese Roll (Single)~80|Veggie Cheese Roll (Double)~100|Soya Chaap Roll (Single)~90|Soya Chaap Roll (Double)~110|Soya Chaap Cheese Roll (Single)~110|Soya Chaap Cheese Roll (Double)~130|Mushroom Roll (Single)~90|Mushroom Roll (Double)~110|Mushroom Cheese Roll (Single)~110|Mushroom Cheese Roll (Double)~130|Mushroom Kosha Roll (Single)~100|Mushroom Kosha Roll (Double)~120|Mushroom Kosha Cheese Roll (Single)~120|Mushroom Kosha Cheese Roll (Double)~140|Cheese Roll (Single)~60|Cheese Roll (Double)~80
Paneer Roll:veg:Paneer Roll (Single)~80|Paneer Roll (Double)~100|Paneer Cheese Roll (Single)~100|Paneer Cheese Roll (Double)~120|Paneer Bhurji Roll (Single)~90|Paneer Bhurji Roll (Double)~110|Paneer Bhurji Cheese Roll (Single)~110|Paneer Bhurji Cheese Roll (Double)~130|Paneer Kosha Roll (Single)~90|Paneer Kosha Roll (Double)~110|Paneer Kosha Cheese Roll (Single)~110|Paneer Kosha Cheese Roll (Double)~130|Paneer Chilli Roll (Single)~110|Paneer Chilli Roll (Double)~130|Paneer Chilli Cheese Roll (Single)~130|Paneer Chilli Cheese Roll (Double)~150|Paneer Tikka Roll (Single)~110|Paneer Tikka Roll (Double)~130|Paneer Tikka Cheese Roll (Single)~130|Paneer Tikka Cheese Roll (Double)~150
Egg Roll:non-veg:Egg Roll (Single)~60|Egg Roll (Double)~80|Egg Cheese Roll (Single)~70|Egg Cheese Roll (Double)~90|Egg Paneer Roll (Single)~100|Egg Paneer Roll (Double)~120|Egg Paneer Cheese Roll (Single)~110|Egg Paneer Cheese Roll (Double)~130|Egg Paneer Bhurji Roll (Single)~110|Egg Paneer Bhurji Roll (Double)~130|Egg Paneer Bhurji Cheese Roll (Single)~120|Egg Paneer Bhurji Cheese Roll (Double)~140|Egg Paneer Kosha Roll (Single)~110|Egg Paneer Kosha Roll (Double)~130|Egg Paneer Kosha Cheese Roll (Single)~120|Egg Paneer Kosha Cheese Roll (Double)~140|Egg Paneer Chilli Roll (Single)~130|Egg Paneer Chilli Roll (Double)~150|Egg Paneer Chilli Cheese Roll (Single)~130|Egg Paneer Chilli Cheese Roll (Double)~150|Egg Paneer Tikka Roll (Single)~120|Egg Paneer Tikka Roll (Double)~140|Egg Paneer Tikka Cheese Roll (Single)~130|Egg Paneer Tikka Cheese Roll (Double)~150|Egg Soya Chaap Roll (Single)~100|Egg Soya Chaap Roll (Double)~120|Egg Soya Chaap Cheese Roll (Single)~110|Egg Soya Chaap Cheese Roll (Double)~130|Egg Mushroom Roll (Single)~100|Egg Mushroom Roll (Double)~120|Egg Mushroom Cheese Roll (Single)~110|Egg Mushroom Cheese Roll (Double)~130
Sandwiches:veg:Veg Coleslaw Sandwich~60|Veg Grilled Sandwich~70|Cheesy Sandwich~99|Paneer Peri Peri Sandwich~99|Pizza Sandwich~109
Pasta:veg:Red Arrabbiata Sauce Pasta~125|White Sauce Pasta~125|Mix Sauce Pasta~149|Spaghetti (Red/White)~149|Cheese Lasagna~149
Sides:veg:Stuffed Cheese Garlic Bread~109
Singles Pizza:veg:Onion Pizza (Single)~69|Capsicum Pizza (Single)~69|Tomato Pizza (Single)~69|Mushroom Pizza (Single)~69|Corn Pizza (Single)~69|Margherita Pizza (Single)~69
Pizza:veg:Mushroom Pizza (Regular)~129|Mushroom Pizza (Medium)~209|Onion Pizza (Regular)~129|Onion Pizza (Medium)~209|Capsicum Pizza (Regular)~129|Capsicum Pizza (Medium)~209|Tomato Pizza (Regular)~129|Tomato Pizza (Medium)~209|Corn Pizza (Regular)~129|Corn Pizza (Medium)~209|Margherita Pizza (Regular)~129|Margherita Pizza (Medium)~209|Fresh Pizza (Regular)~129~Onion, capsicum, corn|Fresh Pizza (Medium)~209~Onion, capsicum, corn|Fresh Farm Pizza (Regular)~139~Onion, capsicum, tomato, mushroom|Fresh Farm Pizza (Medium)~219~Onion, capsicum, tomato, mushroom|Gold Class Pizza (Regular)~139~Capsicum, jalapeno, mushroom|Gold Class Pizza (Medium)~219~Capsicum, jalapeno, mushroom|Teekha Paneer Pizza (Regular)~149~Capsicum, onion, paneer, jalapeno|Teekha Paneer Pizza (Medium)~229~Capsicum, onion, paneer, jalapeno|Maharaja Pizza (Regular)~149~Onion, capsicum, mushroom, corn, paneer|Maharaja Pizza (Medium)~229~Onion, capsicum, mushroom, corn, paneer|Mix Veg Pizza (Regular)~149~Onion, capsicum, tomato, mushroom, corn, paneer, olives, jalapeno|Mix Veg Pizza (Medium)~229~Onion, capsicum, tomato, mushroom, corn, paneer, olives, jalapeno|Farm House Pizza (Regular)~139~Bell pepper, corn, mushroom, broccoli|Farm House Pizza (Medium)~219~Bell pepper, corn, mushroom, broccoli|Prem Pizza (Regular)~149~Bell pepper, corn, mushroom, paneer|Prem Pizza (Medium)~229~Bell pepper, corn, mushroom, paneer
Thali:veg:Veg Thali~99~Mix veg, dal yellow, 2 plain roti, steam rice, salad, pickle|Deluxe Thali~179~Mix veg, paneer, dal makhani, 2 butter roti, plain rice, salad, raita, pickle|Prem Thali~249~Mix veg, paneer, dal makhani, 2 butter naan, jeera rice, salad, raita, pickle, gulab jamun or ice cream
Soups:veg:Manchow Soup~109|Lung Fung Soup~109|Hot n Sour Soup~109|Clear Soup~109|Tomato Soup~109|Sweet Corn Soup~109
Chinese Starters:veg:Veg Spring Roll~99|Cheese Corn Roll~109|Chilli Paneer~189|Honey Chilli Potato~119|Chilli Potato~109|Chilli Mushroom~179|Veg Manchurian~179
Chinese Main Course:veg:Veg Noodles~119|Hakka Noodles~125|Chilli Garlic Noodles~125|Veg Fried Rice~129|Schezwan Rice~139|Chilli Garlic Rice~139|Chilli Paneer Gravy~199|Manchurian Gravy~199|Mushroom Chilli Gravy~199
Momos:veg:Veg Steam Momos~99|Veg Fried Momos~99|Veg Fried KFC Momos~149
Indian Main Course:veg:Nazakat Paneer Special~269|Paneer Butter Masala~229|Paneer Makhani~229|Kadai Paneer~239|Paneer Lababdar~239|Paneer Tikka Taka Tak~249|Paneer Do Pyaza~239|Shahi Paneer~229|Mushroom Do Pyaza~229|Mutter Mushroom~229|Mutter Methi Malai~229|Malai Kofta~249|Dum Aloo (Kashmiri/Bhojpuri)~229|Sabzi Deewani Handi (Mix Veg)~189|Navratan Korma~219|Veg Jalfrezi~189|Dal Makhani~229|Dal Arhar Tadka~189|Dal Nawabi Tadka~179|Chana Masala~179|Soya Chaap Butter Masala~219|Soya Methi Malai~219|Palak Paneer~229|Paneer Tikka Masala~239
Breads:veg:Tandoori Roti~15|Butter Roti~20|Plain Naan~40|Butter Naan~55|Stuff Naan~70|Stuff Kulcha~65|Butter Kulcha~55|Laccha Paratha~40|Red Chilli Paratha~40|Green Chilli Paratha~40|Missi Roti~40|Garlic Naan~55|Cheese Garlic Naan~80
Rice:veg:Steam Rice~80|Jeera Rice~99|Peas Pulao~119|Kashmiri Pulao~149|Veg Pulao~129|Veg Biryani~179
Raita:veg:Plain Curd~89|Mix Raita~99|Boondi Raita~99|Pineapple Raita~109
Salad:veg:Green Salad~90|Tomato Salad~80|Onion Salad~70
Tandoori Starters:veg:Paneer Tikka~229|Paneer Malai Tikka~239|Paneer Achari~229|Tandoori Bharwa Aloo~199|Stuff Mushroom Tikka~219|Stuff Mushroom Afghani Tikka~219|Dahi Kabab~229|Dahi Ke Shole~229|Hara Bhara Kabab~189|Soya Chaap Tikka~189|Soya Chaap Malai~199|Soya Chaap Makhan Wala~199|Veg Seekh Kabab~179
Platters:veg:Tandoor Platter~399~Soya chaap, mushroom tikka, paneer tikka, bharwa aloo, veg seekh kabab|Prem Cafe Platter~449~Paneer tikka, mushroom tikka, bharwa aloo, veg seekh kabab, dal makhani, 2 butter naan
Desserts:veg:Gulab Jamun (1 pc)~40|Butterscotch Ice Cream~85|Strawberry Ice Cream~59|Chocolate Ice Cream~75|Vanilla Ice Cream~69
`.trim().split("\n").flatMap(line => {
  const [category, veg, items] = line.split(":");
  return items.split("|").map(item => {
    const [name, price, description = ""] = item.split("~");
    return { name, category, veg, price: Number(price), description, image: "", emoji: "🍽️" };
  });
}).map((food, index) => ({ id: index + 1, ...food }));
const menuElement = document.getElementById("menu");
const categoriesElement = document.getElementById("categories");
const searchInput = document.getElementById("search");
const cartItemsElement = document.getElementById("cart-items");
const cartCountElement = document.getElementById("cart-count");
const cartTotalElement = document.getElementById("cart-total");
const floatingCart = document.getElementById("floating-cart");
const floatingCount = document.getElementById("floating-count");
const floatingTotal = document.getElementById("floating-total");
const orderButton = document.getElementById("order-btn");
let cart = [];
function restoreCart() {
try {
  const saved = JSON.parse(localStorage.getItem("prem-cart")) || {};
  if (Date.now() - saved.time < 3 * 60 * 60 * 1000) {
    cart = saved.items.flatMap(({ id, quantity }) => {
      const food = foods.find(item => item.id === id);
      return food && quantity > 0 ? [{ ...food, quantity }] : [];
    });
  }
} catch (e) { cart = []; }
}
function saveCart() {
  try {
    localStorage.setItem("prem-cart", JSON.stringify({
      time: Date.now(),
      items: cart.map(({ id, quantity }) => ({ id, quantity }))
    }));
  } catch (e) {}
}
let selectedCategory = "All";
function formatPrice(price) {
  return "₹" + price;
}
const HD_PHOTOS = {
  "Egg Roll": 12737663,
  "Coolers": 27367754,
  "Shakes": 28525200,
  "French Fries": 5836999,
  "Burgers": 41417462,
  "Veg Kathi Roll": 29173095,
  "Paneer Roll": 29173095,
  "Sandwiches": 30910196,
  "Pasta": 29160624,
  "Sides": 9951852,
  "Singles Pizza": 5640013,
  "Pizza": 35625385,
  "Thali": 36478888,
  "Soups": 27098505,
  "Momos": 18803174,
  "Indian Main Course": 11188417,
  "Breads": 10337726,
  "Raita": 35552952,
  "Salad": 18302703,
  "Tandoori Starters": 8414681,
  "Platters": 29173105,
  "Desserts": 7449105
};
function photoTag(category) {
  const backups = typeof CATEGORY_PHOTOS === "undefined" ? {} : CATEGORY_PHOTOS;
  const id = HD_PHOTOS[category];
  const src = id ? `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800` : backups[category];
  return src ? `<img src="${src}" alt="" loading="lazy" data-photo="${category}">` : "";
}
function renderCategories() {
  // On the home screen the photo tiles are the categories. Inside one, show them all in a bar.
  const names = ["All", ...new Set(foods.map(food => food.category))];
  categoriesElement.innerHTML = selectedCategory === "All" ? "" : names.map(name =>
    `<button class="category-btn${name === selectedCategory ? " active" : ""}" type="button" data-category="${name}">${name}</button>`
  ).join("");
  const active = categoriesElement.querySelector(".active");
  if (active) categoriesElement.scrollLeft += active.getBoundingClientRect().left - categoriesElement.getBoundingClientRect().left - 60;
}
function showMenuTop() {
  menuElement.style.scrollMarginTop = "70px";
  menuElement.scrollIntoView();
}
function renderCategoryList() {
  menuElement.innerHTML = [...new Set(foods.map(food => food.category))].map(category => {
    const count = foods.filter(food => food.category === category).length;
    return `
      <button class="category-tile" type="button" data-open="${category}">
        ${photoTag(category)}
        <span>${category}<small>${count} ${count === 1 ? "item" : "items"}</small></span>
      </button>`;
  }).join("");
}
function renderMenu() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  if (selectedCategory === "All" && !searchTerm) {
    renderCategoryList();
    return;
  }
  const filteredFoods = foods.filter(food => {
    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;
    const matchesSearch =
      food.name.toLowerCase().includes(searchTerm) ||
      food.description.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
  if (filteredFoods.length === 0) {
    menuElement.innerHTML = `
      <p class="no-results">
        No matching items found. Try another search.
      </p>
    `;
    return;
  }
  menuElement.innerHTML = filteredFoods.map((food, index) => {
    // A photo heading wherever a new category starts
    const previous = filteredFoods[index - 1];
    const heading = previous && previous.category === food.category ? "" : `
      <div class="category-banner">
        ${photoTag(food.category)}
        <h3>${food.category}</h3>
      </div>`;
    const cartItem = cart.find(item => item.id === food.id);
    const quantity = cartItem ? cartItem.quantity : 0;
    return heading + `
      <article class="menu-card">
        ${food.image ? `<div class="menu-image">
          <img
            src="${food.image}"
            alt="${food.name}"
            loading="lazy"
          >
        </div>` : ""}
        <div class="menu-content">
          ${food.veg ? `<span class="food-tag ${food.veg}">${food.veg === "veg" ? "● Veg" : "▲ Non-veg"}</span>` : ""}
          <h3>${food.name}</h3>
          <p class="menu-description">
            ${food.description}
          </p>
          <div class="menu-bottom">
            <span class="menu-price">
              ${formatPrice(food.price)}
            </span>
            ${
              quantity === 0
              ? `
                <button
                  class="add-btn"
                  type="button"
                  data-add="${food.id}"
                >
                  + Add
                </button>
              `
              : `
                <div class="quantity-controls">
                  <button
                    type="button"
                    data-menu-minus="${food.id}"
                    aria-label="Decrease quantity"
                  >−</button>
                  <span>${quantity}</span>
                  <button
                    type="button"
                    data-menu-plus="${food.id}"
                    aria-label="Increase quantity"
                  >+</button>
                </div>
              `
            }
          </div>
        </div>
      </article>
    `;
  }).join("");
  menuElement.querySelectorAll(".menu-image img").forEach(img => {
    img.addEventListener("error", function () {
      const food = filteredFoods.find(
        item => item.name === img.alt
      );
      const fallback = document.createElement("div");
      fallback.className = "image-fallback";
      const emoji = document.createElement("span");
      emoji.textContent = food ? food.emoji : "🍽️";
      const name = document.createElement("small");
      name.textContent = food ? food.name : "Prem Cafe";
      fallback.appendChild(emoji);
      fallback.appendChild(name);
      img.replaceWith(fallback);
    }, { once: true });
  });
}
function addToCart(id) {
  const food = foods.find(item => item.id === id);
  if (!food) return;
  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...food,
      quantity: 1
    });
  }
  updateDisplay();
}
function changeQuantity(id, change) {
  const item = cart.find(product => product.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }
  updateDisplay();
}
function getCartCount() {
  return cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
}
function getCartTotal() {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}
function renderCart() {
  if (cart.length === 0) {
    cartItemsElement.innerHTML = `
      <p class="empty-cart">
        Your cart is waiting for something delicious.
      </p>
    `;
  } else {
    cartItemsElement.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${formatPrice(item.price)} each</p>
        </div>
        <div class="quantity-controls">
          <button
            type="button"
            data-minus="${item.id}"
            aria-label="Remove one ${item.name}"
          >−</button>
          <span>${item.quantity}</span>
          <button
            type="button"
            data-plus="${item.id}"
            aria-label="Add one ${item.name}"
          >+</button>
        </div>
      </div>
    `).join("");
  }
}
function updateDisplay() {
  const count = getCartCount();
  const total = getCartTotal();
  saveCart();
  renderCart();
  renderMenu();
  cartCountElement.textContent = `(${count})`;
  cartTotalElement.textContent = formatPrice(total);
  floatingCount.textContent =
    `${count} ${count === 1 ? "item" : "items"}`;
  floatingTotal.textContent = formatPrice(total);
  floatingCart.hidden = count === 0;
}
categoriesElement.addEventListener("click", function (event) {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  renderCategories();
  renderMenu();
  showMenuTop();
});
menuElement.addEventListener("error", event => {
  const image = event.target;
  const backup = typeof CATEGORY_PHOTOS !== "undefined" && CATEGORY_PHOTOS[image.dataset.photo];
  if (backup && image.src !== backup) image.src = backup;
  else if (image.dataset.photo) image.remove();
}, true);
menuElement.addEventListener("click", function (event) {
  const tile = event.target.closest("[data-open]");
  if (tile) {
    selectedCategory = tile.dataset.open;
    searchInput.value = "";
    renderCategories();
    renderMenu();
    showMenuTop();
    return;
  }
  const addButton = event.target.closest("[data-add]");
  const plusButton = event.target.closest("[data-menu-plus]");
  const minusButton = event.target.closest("[data-menu-minus]");
  if (addButton) {
    addToCart(Number(addButton.dataset.add));
  }
  if (plusButton) {
    changeQuantity(Number(plusButton.dataset.menuPlus), 1);
  }
  if (minusButton) {
    changeQuantity(Number(minusButton.dataset.menuMinus), -1);
  }
});
cartItemsElement.addEventListener("click", function (event) {
  const plusButton = event.target.closest("[data-plus]");
  const minusButton = event.target.closest("[data-minus]");
  if (plusButton) {
    changeQuantity(Number(plusButton.dataset.plus), 1);
  }
  if (minusButton) {
    changeQuantity(Number(minusButton.dataset.minus), -1);
  }
});
searchInput.addEventListener("input", renderMenu);
floatingCart.addEventListener("click", function () {
  document.getElementById("cart-section").scrollIntoView({
    behavior: "smooth"
  });
});
let locationLink = "";
const locationButton = document.getElementById("location-btn");
const locationStatus = document.getElementById("location-status");
function showLocationPopup(message) {
  const overlay = document.createElement("div");
  overlay.className = "popup-overlay";
  overlay.innerHTML = `
    <div class="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title">
      <h3 id="popup-title">📍 Enable location</h3>
      <p></p>
      <button type="button" class="order-btn">Try again</button>
      <button type="button" class="popup-close">Close</button>
    </div>`;
  overlay.querySelector("p").textContent = message;
  overlay.querySelector(".order-btn").onclick = () => { overlay.remove(); getLocation(true); };
  overlay.querySelector(".popup-close").onclick = () => overlay.remove();
  if (/Android/i.test(navigator.userAgent)) {
    const link = document.createElement("a");
    link.className = "popup-chrome";
    link.textContent = "Open in Chrome";
    link.href = `intent://${location.host}${location.pathname}${location.search}#Intent;scheme=https;package=com.android.chrome;end`;
    overlay.querySelector(".popup").appendChild(link);
  }
  document.body.appendChild(overlay);
}
function locationFailed(message) {
  locationLink = "";
  locationButton.disabled = false;
  locationStatus.textContent = "Location not added yet.";
  showLocationPopup(message);
}
function getLocation(precise) {
  if (!navigator.geolocation) {
    locationFailed("This browser can't share location. Open this page in Chrome or Safari.");
    return;
  }
  locationButton.disabled = true;
  locationStatus.textContent = "Getting your location...";
  let finished = false;
  const watchdog = setTimeout(() => {
    finished = true;
    locationFailed("Your browser hasn't shared your location. If it is asking for permission, tap Allow, then Try again. Otherwise open this page in Chrome or Safari.");
  }, 15000);
  const done = () => { clearTimeout(watchdog); return finished; };
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      done();
      document.querySelectorAll(".popup-overlay").forEach(popup => popup.remove());
      locationLink = `https://maps.google.com/?q=${coords.latitude},${coords.longitude}`;
      locationButton.disabled = false;
      locationButton.textContent = "✅ Location added - tap to update";
      locationStatus.innerHTML = `Accurate to about ${Math.round(coords.accuracy)} m. <a href="${locationLink}" target="_blank" rel="noopener">Check on map</a>`;
    },
    error => {
      if (done()) return;
      if (error.code === 1) {
        locationFailed("Location is blocked. Tap the icon beside the website address, open Permissions, set Location to Allow and refresh. If you opened this inside another app, open it in Chrome or Safari.");
      } else if (precise) {
        getLocation(false);
      } else {
        locationFailed("We couldn't find you. Swipe down from the top of your phone, turn Location on, then tap Try again.");
      }
    },
    { enableHighAccuracy: precise, timeout: precise ? 10000 : 20000, maximumAge: precise ? 0 : 60000 }
  );
}
locationButton.addEventListener("click", () => getLocation(true));
orderButton.addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Please add at least one item to your cart.");
    return;
  }
  const customerName =
    document.getElementById("customer-name").value.trim();
  const address =
    document.getElementById("address").value.trim();
  if (!customerName || !locationLink) {
    alert("Please enter your name and tap the Share my current location button before ordering.");
    return;
  }
  if (
    !/^\d{10,15}$/.test(WHATSAPP_NUMBER.replace(/\D/g, "")) ||
    WHATSAPP_NUMBER.includes("X")
  ) {
    alert("Please add the cafe's WhatsApp number in script.js first.");
    return;
  }
  let message = `🧾 *NEW ORDER*\n`;
  message += `Name: ${customerName}\n\n`;
  if (address) message = message.trimEnd() + `\nAddress: ${address}\n`;
  if (locationLink) message = message.trimEnd() + `\n📍 ${locationLink}\n`;
  message += `\n`;
  cart.forEach(item => {
    message += `${item.quantity} × ${item.name} - ₹${item.price * item.quantity}\n`;
  });
  message += `\n*Total: ₹${getCartTotal()}*`;
  const note = document.getElementById("order-note").value.trim();
  if (note) message += `\n📝 ${note}`;
  message += `\n🕒 ${new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}`;
  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
});
function parseCSV(text) {
  const rows = [[""]];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const row = rows[rows.length - 1];
    if (quoted) {
      if (c !== '"') row[row.length - 1] += c;
      else if (text[i + 1] === '"') { row[row.length - 1] += c; i++; }
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push("");
    else if (c === "\n") rows.push([""]);
    else if (c !== "\r") row[row.length - 1] += c;
  }
  return rows;
}
function clean(value) {
  return value.replace(/</g, "‹").replace(/>/g, "›").replace(/"/g, "”");
}
function makeId(name) {
  return [...name].reduce((hash, ch) => (hash * 31 + ch.codePointAt(0)) >>> 0, 7);
}
async function loadSheet() {
  const response = await fetch(SHEET_CSV_URL, { cache: "no-store" });
  if (!response.ok) throw new Error("Sheet not available");
  const [header, ...rows] = parseCSV(await response.text());
  const keys = header.map(key => key.trim().toLowerCase());
  if (!keys.includes("name") || !keys.includes("price")) throw new Error("Wrong columns");
  return rows.flatMap(row => {
    const item = Object.fromEntries(keys.map((key, i) => [key, (row[i] || "").trim()]));
    const price = Number(item.price.replace(/[₹,\s]/g, ""));
    if (!item.name || !(price > 0) || (item.available || "").toLowerCase() === "no") return [];
    const veg = (item.veg || "").toLowerCase();
    return [{
      id: makeId(item.name),
      name: clean(item.name),
      category: clean(item.category || "Menu"),
      price,
      description: clean(item.description || ""),
      image: clean(item.image || ""),
      veg: veg === "veg" || veg === "non-veg" ? veg : "",
      emoji: "🍽️"
    }];
  });
}
async function start() {
  if (SHEET_CSV_URL) {
    menuElement.innerHTML = `<p class="no-results">Loading menu...</p>`;
    try {
      foods = await loadSheet();
    } catch (error) {
      menuElement.innerHTML = `<p class="no-results">Menu couldn't load. Please refresh or ask our staff.</p>`;
      return;
    }
  }
  restoreCart();
  renderCategories();
  updateDisplay();
}
start();
