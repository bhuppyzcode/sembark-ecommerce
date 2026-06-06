# 🛒 E-Commerce Web App — Sembark Tech Frontend Assignment

A basic e-commerce web application built with **React JS (Vite)**, **React Router**, **Context API**, **Redux Toolkit**, and the [Platzi Fake Store API](https://fakeapi.platzi.com). Users can browse products, view product details, filter by category, and manage a shopping cart.

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 16.x
- npm >= 8.x

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/bhuppyzcode/sembark-ecommerce.git
cd sembark-ecommerce

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will open at [http://localhost:5173](http://localhost:5173).

---

## ✅ Features Implemented

### 1. Home Page — Product Listing
- Displays a responsive grid of products fetched from the Platzi Fake Store API, showing name, price, and thumbnail.
- Each product card links to its detail page (`/product/:id`).
- **Filter** by one or multiple categories simultaneously.
- When filters are applied, products are **re-fetched from the API** for the selected category — no local filtering.

### 2. Product Detail Page
- Dynamic routing: `/product/:id`
- Product data is **fetched dynamically from the API** based on the `id` in the URL.
- Displays: product title, description, price, category, and images.
- "Add to Cart" button to add the item to the cart.

### 3. Cart
- Add items from the Product Detail Page.
- Remove items from the cart.
- Footer displays **total cart value** and **number of items** at all times.

### 4. Navigation
- Navigation between Home Page, Product Detail Page, and Cart page.
- Breadcrumb / back button on the Product Detail Page to return to the Home Page.

### 5. State Management
- Cart state is managed via **React Context API**.

### 6. Data Fetching
- Uses the [`got`](https://github.com/sindresorhus/got) HTTP client for all API calls.
- Category list is fetched dynamically from the API.
- Product listing is re-fetched whenever filters change.

### 7. Responsiveness
- Fully mobile-responsive using **inline styling** throughout the application.

---

## 🔧 Tech Stack

| Category | Technology |
|---|---|
| Framework | React JS (Vite) |
| Language | JavaScript + TypeScript |
| Routing | React Router v6 |
| State Management | React Context API + Redux Toolkit |
| HTTP Client | `got` |
| Styling | Inline styles (mobile-responsive) |
| API | [Platzi Fake Store API](https://fakeapi.platzi.com) |

---

## 📌 Assumptions & Limitations

- **No TypeScript** — the assignment explicitly requires plain JavaScript with CRA.
- **No `useSearchParams`** — URL filter state is managed manually using the History API and `URLSearchParams` directly, as required.
- Filters are not applied client-side; every filter change triggers a new API request.
- The Platzi Fake API occasionally returns inconsistent or limited data; product detail pages gracefully handle missing fields.
- Cart quantity management (incrementing the same item) is supported; duplicate products increase quantity rather than adding a separate entry.

---


[bhuppyzcode@gmail.com](mailto:bhuppyzcode@gmail.com)