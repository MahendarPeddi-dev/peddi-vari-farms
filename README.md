# 🌾 Peddi Vari Farms – E-Commerce Website

> **మా పొలం నుండి మీ ఇంటికి** — From our farm to your home

A complete, modern, mobile-first React e-commerce website for a rural farm business based in Telangana, India.

---

## 🚀 Quick Start

```bash
# 1. Navigate into the project
cd peddi-vari-farms

# 2. Install all dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

---

## 🏗️ Project Structure

```
peddi-vari-farms/
├── public/
│   └── index.html               # HTML shell + Google Fonts
├── src/
│   ├── index.js                 # React entry point
│   ├── index.css                # Global styles + Tailwind directives
│   ├── App.jsx                  # Root component, shared state
│   │
│   ├── context/
│   │   └── CartContext.jsx      # Cart state via React Context
│   │
│   ├── data/
│   │   └── products.js          # Mock product & category data
│   │
│   └── components/
│       ├── StampLogo.jsx        # Circular stamp-style SVG badge logo
│       ├── Header.jsx           # Sticky nav with search & cart icon
│       ├── Hero.jsx             # Full-screen hero section
│       ├── CategoryFilter.jsx   # Horizontal scrollable filter pills
│       ├── ProductCard.jsx      # Individual product card
│       ├── ProductGrid.jsx      # Products section + filter logic
│       ├── AboutSection.jsx     # Features / about section
│       ├── CartDrawer.jsx       # Slide-in cart with WhatsApp checkout
│       └── Footer.jsx           # Contact, social links, location
│
├── tailwind.config.js           # Custom theme (navy, green, gold)
├── postcss.config.js            # PostCSS for Tailwind
└── package.json
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎨 Brand Design | Stamp-style SVG logo, Telugu + English bilingual |
| 📱 Mobile First | Fully responsive, hamburger menu on mobile |
| 🗂️ Category Filter | Filter by Vegetables, Fruits, Eggs, Poultry, Meat, Spices |
| 🔍 Search Bar | Live search by product name or Telugu name |
| 🛒 Cart System | Add/remove/delete items, qty controls, live total |
| 💬 WhatsApp Checkout | Opens WhatsApp with a pre-filled order message |
| 🌿 16 Mock Products | Across 6 categories with bilingual names |
| 🎞️ Animations | Fade-in, slide-up, hover lifts, cart badge pulse |

---

## ⚙️ Customisation Guide

### 1. Update WhatsApp Number
In `src/components/CartDrawer.jsx`, find:
```js
`https://wa.me/919999999999?text=...`
```
Replace `919999999999` with your actual WhatsApp number (country code + number, no `+`).

### 2. Add / Edit Products
Open `src/data/products.js` and add entries to the `products` array:
```js
{
  id: 17,
  category: "vegetables",       // must match a category id
  name: "Green Chilli",
  nameTe: "పచ్చి మిర్చి",
  price: 60,
  unit: "per 250g",
  image: "https://...",          // any image URL
  badge: "Spicy",                // or null
  inStock: true,
}
```

### 3. Change Colours
Edit `tailwind.config.js` → `theme.extend.colors`:
```js
navy: { DEFAULT: "#1a2e4f", ... },
farm: { green: "#1b5e20", gold: "#f9a825", ... }
```

### 4. Update Contact Details
In `src/components/Footer.jsx`, update the address, phone number, email, and social links.

### 5. Replace Product Images
Replace the `image` URLs in `src/data/products.js` with your own photos (hosted on Cloudinary, S3, etc.).

---

## 🛠️ Tech Stack

- **React 18** – Functional components + hooks
- **Tailwind CSS 3** – Utility-first styling with custom theme
- **React Context** – Lightweight cart state management
- **No backend** – All data is mock JSON (ready to connect to an API)
- **No paid libraries** – 100% free and open-source

---

## 📦 Build for Production

```bash
npm run build
```

Output goes to the `/build` folder. Deploy to **Netlify**, **Vercel**, or any static host by uploading that folder.

---

## 🌐 Deployment (Netlify – One Click)

1. Run `npm run build`
2. Drag the `/build` folder to [netlify.com/drop](https://app.netlify.com/drop)
3. Your site is live in seconds!

---

## 📞 Contact

**Peddi Vari Farms**  
Peddi Vari Thanda, Nalgonda District, Telangana  
📱 WhatsApp: +91 99999 99999  
📷 Instagram: @peddivarifarms

---

*Made with ❤️ for farmers of Telangana*  
*తెలంగాణ రైతుల కోసం తయారు చేయబడింది*
