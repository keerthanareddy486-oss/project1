# SmartCart — Find your everyday favorite

A polished, responsive online shopping mini project built with HTML, CSS, and vanilla JavaScript. Browse the catalog, search and filter finds, manage a persistent shopping bag, and walk through a sample checkout—all without a database or paid API.

## Run locally

1. Download or clone this project.
2. Open the project folder in Visual Studio Code.
3. Start `index.html` with the **Live Server** extension, or open the HTML file directly in a modern browser.
4. An internet connection is needed to load product photography and the optional Google Fonts.

## Project structure

```text
SmartCart/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
```

Product and lifestyle photos use remotely hosted Unsplash image URLs, so there are no large image files to download. The `assets` folder is available for adding locally hosted images later.

## Features

- Responsive home page with mobile-friendly navigation, product discovery, category cards, about section, contact form, and footer.
- Twelve sample products across Electronics, Fashion, Beauty Products, Home Appliances, Footwear, and Accessories.
- Live product-name/category search, category filtering, and featured or price-based sorting.
- Shopping bag with quantity controls, item removal, automatic subtotal, and a free-shipping progress indicator.
- LocalStorage persistence for the shopping bag and the demo customer's name and email.
- Validated sign-in/registration and a sample checkout with order confirmation.
- Working contact and newsletter demo forms, favorites, and Buy Now buttons.

## LocalStorage and demo security

The demo stores cart contents under `smartcart-cart` and a registered profile (name and email only) under `smartcart-user`. Passwords are checked in the browser but are **never saved**; sign-in is a front-end demonstration, not real authentication. Checkout does not process a payment or send an order to a server. Contact and newsletter submissions show an on-page demo confirmation and are not transmitted.

## Customization

- Edit the sample product and category data near the top of `script.js`.
- Update the layout, colors, and responsive breakpoints in `style.css`.
- Replace remote Unsplash image URLs with your own local images when desired.

## License

This project is provided as a learning/demo mini project. Product names, reviews, prices, and checkout details are sample data.
