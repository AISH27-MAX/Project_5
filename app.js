const STORAGE_KEY = "interncircle_shop_cart_v1";

const products = [
  { id: 1, name: "Grid Notebook", price: 140, category: "Stationery", imageText: "A5 Grid Pad" },
  { id: 2, name: "Gel Pen Set", price: 95, category: "Stationery", imageText: "6-Pack Pens" },
  { id: 3, name: "Desk Lamp", price: 680, category: "Lighting", imageText: "LED Task Lamp" },
  { id: 4, name: "Cable Organizer", price: 190, category: "Accessories", imageText: "Cord Pouch" },
  { id: 5, name: "Laptop Stand", price: 850, category: "Ergonomics", imageText: "Alu Riser" },
  { id: 6, name: "Mouse Pad XL", price: 320, category: "Accessories", imageText: "Desk Mat" },
  { id: 7, name: "Sticky Notes Pack", price: 110, category: "Stationery", imageText: "Memo Cubes" },
  { id: 8, name: "Insulated Mug", price: 460, category: "Workspace", imageText: "Thermal Mug" },
];

let cart = loadCart();

const catalogGrid = document.getElementById("catalog-grid");
const cartContainer = document.getElementById("cart-container");
const cartBadge = document.getElementById("cart-badge");
const subtotalEl = document.getElementById("subtotal");
const deliveryEl = document.getElementById("delivery");
const totalEl = document.getElementById("total");
const checkoutBtn = document.getElementById("checkout-btn");
const dialog = document.getElementById("checkout-dialog");
const dialogItems = document.getElementById("dialog-items");
const dialogTotal = document.getElementById("dialog-total");
const confirmDemoBtn = document.getElementById("confirm-demo-btn");
const closeDialogBtn = document.getElementById("close-dialog-btn");

function formatINR(amount) {
  return amount.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
}

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

    const clean = {};
    Object.keys(parsed).forEach((id) => {
      const qty = Number(parsed[id]);
      const exists = products.some((p) => p.id === Number(id));
      if (exists && Number.isInteger(qty) && qty > 0) {
        clean[String(id)] = qty;
      }
    });
    return clean;
  } catch (err) {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    // Ignore storage errors
  }
}

function addToCart(id) {
  const product = products.find((p) => p.id === Number(id));
  if (!product) return;

  const key = String(product.id);
  cart[key] = (cart[key] || 0) + 1;
  saveCart();
  render();
}

function changeQuantity(id, delta) {
  const key = String(id);
  if (!cart[key]) return;

  const nextQty = cart[key] + delta;
  if (nextQty <= 0) {
    delete cart[key];
  } else {
    cart[key] = nextQty;
  }
  saveCart();
  render();
}

function removeItem(id) {
  const key = String(id);
  delete cart[key];
  saveCart();
  render();
}

function calculateTotals() {
  const itemIds = Object.keys(cart);

  const itemCount = itemIds.reduce((count, id) => count + cart[id], 0);

  const subtotal = itemIds.reduce((sum, id) => {
    const product = products.find((p) => p.id === Number(id));
    if (!product) return sum;
    return sum + product.price * cart[id];
  }, 0);

  const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;
  const total = subtotal + delivery;

  return { itemCount, subtotal, delivery, total };
}

function renderCatalog() {
  catalogGrid.textContent = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const art = document.createElement("div");
    art.className = "product-art";
    art.textContent = product.imageText;

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatINR(product.price);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary";
    addBtn.textContent = "Add to Cart";
    addBtn.dataset.action = "add";
    addBtn.dataset.id = String(product.id);

    card.append(art, category, name, price, addBtn);
    catalogGrid.append(card);
  });
}

function renderCart(totals) {
  cartContainer.textContent = "";
  const ids = Object.keys(cart);

  if (ids.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-cart";
    emptyMsg.textContent = "Your cart is empty. Add items from the catalog above.";
    cartContainer.append(emptyMsg);
    checkoutBtn.disabled = true;
  } else {
    checkoutBtn.disabled = false;

    const wrap = document.createElement("div");
    wrap.className = "cart-table-wrap";

    const table = document.createElement("table");
    table.className = "cart-table";

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    ["Item", "Price", "Quantity", "Line Total", "Action"].forEach((heading) => {
      const th = document.createElement("th");
      th.textContent = heading;
      headRow.append(th);
    });
    thead.append(headRow);

    const tbody = document.createElement("tbody");

    ids.forEach((id) => {
      const product = products.find((p) => p.id === Number(id));
      if (!product) return;

      const qty = cart[id];
      const lineTotal = product.price * qty;

      const tr = document.createElement("tr");

      const nameTd = document.createElement("td");
      nameTd.textContent = product.name;

      const priceTd = document.createElement("td");
      priceTd.textContent = formatINR(product.price);

      const qtyTd = document.createElement("td");
      const qtyBox = document.createElement("div");
      qtyBox.className = "qty-controls";

      const decBtn = document.createElement("button");
      decBtn.type = "button";
      decBtn.className = "qty-btn";
      decBtn.textContent = "-";
      decBtn.dataset.action = "dec";
      decBtn.dataset.id = String(product.id);
      decBtn.setAttribute("aria-label", `Decrease quantity of ${product.name}`);

      const qtyVal = document.createElement("span");
      qtyVal.textContent = String(qty);

      const incBtn = document.createElement("button");
      incBtn.type = "button";
      incBtn.className = "qty-btn";
      incBtn.textContent = "+";
      incBtn.dataset.action = "inc";
      incBtn.dataset.id = String(product.id);
      incBtn.setAttribute("aria-label", `Increase quantity of ${product.name}`);

      qtyBox.append(decBtn, qtyVal, incBtn);
      qtyTd.append(qtyBox);

      const lineTd = document.createElement("td");
      lineTd.textContent = formatINR(lineTotal);

      const actionTd = document.createElement("td");
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.textContent = "Remove";
      removeBtn.dataset.action = "remove";
      removeBtn.dataset.id = String(product.id);

      actionTd.append(removeBtn);
      tr.append(nameTd, priceTd, qtyTd, lineTd, actionTd);
      tbody.append(tr);
    });

    table.append(thead, tbody);
    wrap.append(table);
    cartContainer.append(wrap);
  }

  const label = totals.itemCount === 1 ? "item" : "items";
  cartBadge.textContent = `Cart: ${totals.itemCount} ${label}`;
  subtotalEl.textContent = formatINR(totals.subtotal);
  deliveryEl.textContent = formatINR(totals.delivery);
  totalEl.textContent = formatINR(totals.total);
}

function openCheckoutDialog() {
  const totals = calculateTotals();
  dialogItems.textContent = "";

  Object.keys(cart).forEach((id) => {
    const product = products.find((p) => p.id === Number(id));
    if (!product) return;

    const line = document.createElement("p");
    line.style.margin = "0";
    line.textContent = `${product.name} × ${cart[id]} = ${formatINR(product.price * cart[id])}`;
    dialogItems.append(line);
  });

  dialogTotal.textContent = `Subtotal: ${formatINR(totals.subtotal)} | Delivery: ${formatINR(totals.delivery)} | Total: ${formatINR(totals.total)}`;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function closeCheckoutDialog() {
  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

function render() {
  const totals = calculateTotals();
  renderCart(totals);
}

catalogGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action='add']");
  if (!btn) return;
  addToCart(btn.dataset.id);
});

cartContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const { action, id } = btn.dataset;
  if (action === "inc") changeQuantity(id, 1);
  if (action === "dec") changeQuantity(id, -1);
  if (action === "remove") removeItem(id);
});

checkoutBtn.addEventListener("click", openCheckoutDialog);

closeDialogBtn.addEventListener("click", closeCheckoutDialog);

confirmDemoBtn.addEventListener("click", () => {
  cart = {};
  saveCart();
  closeCheckoutDialog();
  render();
});

renderCatalog();
render();