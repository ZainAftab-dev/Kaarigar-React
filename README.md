# Kaarigar - Handmade Marketplace (React)

Kaarigar is an online store for handmade products made by artisans in Pakistan.
This is the frontend, made with React, React Router and Vite.

**Live demo:** https://kaarigar-react.vercel.app

## Features
- Browse 12 handmade products with search, category filter and sort by price
- Cart with quantity changes and automatic delivery charges
- Checkout form with payment method selection
- Sign up, login and order history

## Built with
React 19, React Router 7, Vite 8 and plain CSS

## How to run
You need Node.js 22 or newer.

```
git clone https://github.com/ZainAftab-dev/Kaarigar-React.git
cd Kaarigar-React
npm install
npm run dev
```

Then open http://localhost:5173

Demo account: ahmed@gmail.com / 123456 (or create a new account on the Sign Up page)

## Deploy on Vercel
Push this folder to GitHub and import the repo on vercel.com. The settings are already in `vercel.json`.

## Pages
| Address | File | What it does |
|---|---|---|
| / | Home.jsx | Banner, categories, featured products |
| /shop | Shop.jsx | All products with search, category filter and sort by price |
| /product/3 | Product.jsx | Details of one product |
| /cart | Cart.jsx | Change quantity, remove items, see total |
| /checkout | Checkout.jsx | Delivery form and payment method, places the order |
| /login | Login.jsx | Login |
| /signup | Signup.jsx | Create a new account |
| /orders | Orders.jsx | Orders placed by the logged-in user |

## Files
| File | What it contains |
|---|---|
| src/main.jsx | Starting point, puts App on the page |
| src/App.jsx | Routes, and the cart and user state |
| src/components/ | Header, Footer, ProductCard (reused on many pages) |
| src/pages/ | One component for each page |
| src/data/products.js | List of the 12 products |
| src/utils/ | Helper functions (prices, totals, localStorage) |
| src/style.css | All the design |
| public/images/ | Product photos |

## How data is saved
There is no backend yet, so data is saved in the browser using localStorage:
`cart`, `users`, `currentUser` and `orders`.
Payment is not real, the chosen method is only saved with the order.

## Delivery rule
Free delivery on orders of Rs. 3,000 or more, otherwise Rs. 200.

Photos are free-to-use images from Pexels (pexels.com).
