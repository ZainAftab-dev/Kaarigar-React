# Kaarigar - Handmade Marketplace (React)

Kaarigar is an online store for handmade products made by artisans in Pakistan.
The frontend is made with React, and the backend with Express and MongoDB.

**Live demo:** https://kaarigar-react.vercel.app

## Features
- Browse 12 handmade products with search, category filter and sort by price
- Cart with quantity changes and automatic delivery charges
- Checkout form with payment method selection
- Sign up, login and order history

## Built with
- **Frontend:** React, React Router, Vite and plain CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Password hashing:** bcryptjs

## How to run
You need Node.js 22.9 or newer, and MongoDB running on `localhost:27017`.
With Docker Desktop, run this once to get MongoDB:

```
docker run -d --name mongodb --restart unless-stopped -p 127.0.0.1:27017:27017 -v mongodb-data:/data/db mongo:8.0
```

Install the project:

```
git clone https://github.com/ZainAftab-dev/Kaarigar-React.git
cd Kaarigar-React
npm install
```

Then use two terminals:

```
npm run server
```

```
npm run dev
```

Then open http://localhost:5173 and create an account on the Sign Up page.

## Deploy on Vercel
Push this folder to GitHub and import the repo on vercel.com. The settings are already in `vercel.json`.
The live site needs an online database (MongoDB Atlas): add its connection string in the Vercel project settings as `MONGODB_URI`.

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
| server.js | Backend: MongoDB connection, models and API routes |
| api/index.js | Lets Vercel run server.js |
| src/main.jsx | Starting point, puts App on the page |
| src/App.jsx | Routes, and the cart and user state |
| src/components/ | Header, Footer, ProductCard (reused on many pages) |
| src/pages/ | One component for each page |
| src/data/products.js | List of the 12 products |
| src/utils/api.js | Functions that call the backend |
| src/utils/ | Other helper functions (prices, totals, localStorage) |
| src/style.css | All the design |
| public/images/ | Product photos |

## How data is saved
| Data | Where |
|---|---|
| Users | MongoDB, `users` collection (passwords are hashed) |
| Orders | MongoDB, `orders` collection (`userId` links each order to its user) |
| Cart and logged-in user | localStorage in the browser |
| Products | `src/data/products.js` |

Payment is not real, the chosen method is only saved with the order.

## API routes
| Method | Route | What it does |
|---|---|---|
| POST | /api/signup | Create a new user |
| POST | /api/login | Check email and password |
| POST | /api/orders | Save a new order |
| GET | /api/orders/:userId | Get all orders of one user |

## Delivery rule
Free delivery on orders of Rs. 3,000 or more, otherwise Rs. 200.

Photos are free-to-use images from Pexels (pexels.com).
