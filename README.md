DeskCraft — Mini E-Commerce App

InternCircle Online Internship | Fullstack Web Development — Project 05

An interactive single-page mini e-commerce storefront and shopping cart built with semantic HTML5, responsive CSS Grid, and vanilla JavaScript. Products are rendered dynamically from a structured JavaScript data array, with full cart state management, INR currency calculation, localStorage persistence, and a <dialog> demonstration checkout preview.

Features

Dynamic Product Catalogue: Renders 8 workspace and stationery items directly from a JavaScript products array using document.createElement and textContent.

Interactive Shopping Cart: Add items, increment/decrement quantities, or remove items via event delegation keyed by product id.

Automated Totals & Delivery Rules: Computes live item count, subtotal (Array.prototype.reduce), conditional delivery fee (₹40 on orders below ₹500, free delivery on orders ₹500+), and grand total formatted in Indian Rupees (en-IN).

Demo Checkout Modal: Uses the native HTML <dialog> element to display an itemized order summary clearly marked as a demonstration with no real payment processing.

Persistent Cart State: Saves cart quantities in localStorage so items survive page reloads, with safe validation on startup.

Tech Stack

HTML5: Semantic sections, accessible ARIA live regions, and native <dialog> modal.

CSS3: Responsive CSS Grid (4-column desktop, 2-column tablet, 1-column mobile), custom properties (:root), and keyboard :focus-visible states.

JavaScript (ES6+): Array methods (find, reduce, forEach), event delegation, toLocaleString('en-IN'), and Window.localStorage.

Folder Structure

project-5-shop/
├── index.html   # Semantic storefront layout, cart container, and checkout dialog
├── style.css    # Responsive grid layout, cart table styling, and modal styles
├── app.js       # Product catalog data, cart state logic, and DOM rendering
└── README.md    # Project documentation



How to Run Locally

Clone or download this repository:

git clone https://github.com/AISH27-MAX/Project_5.git



Open the project folder in VS Code.

Open index.html in your browser or launch it with the Live Server extension.

How Totals Are Calculated

Cart quantities are stored in an object keyed by product id. Whenever the cart updates, calculateTotals() uses Array.prototype.reduce() to sum product.price * quantity for the subtotal, applies a ₹40 delivery fee if 0 < subtotal < 500 (₹0 otherwise), and formats all amounts with toLocaleString('en-IN', { style: 'currency', currency: 'INR' }).
