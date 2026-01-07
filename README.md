# Transactions Display

A responsive, paginated transactions dashboard built with **Next.js**, **TypeScript**, and **Tailwind CSS**.
The application displays a list of transactions with filtering, pagination, and currency formatting, optimized for both desktop and mobile views.

**Live Demo:** [https://ree-test.vercel.app](https://ree-test.vercel.app)
**GitHub Repository:** [https://github.com/V4vamp/ree-test](https://github.com/V4vamp/ree-test)

---

## Features

* 📄 **Paginated Transactions List**
* 🔍 **Filter by Transaction Status** (All, Success, Pending, Failed)
* 💰 **Naira (₦) Currency Formatting**
* 📱 **Fully Responsive UI**

  * Table view for large screens
  * Card-based layout for mobile
* 🎨 **Clean, minimal TailwindCSS styling**
* ⚡ **Optimized rendering using React hooks**

---

## Tech Stack

* **Next.js** – Application framework
* **TypeScript** – Type safety & better DX
* **Tailwind CSS** – Utility-first styling
* **React Hooks** – `useState`, `useMemo`
* **Vercel** – Deployment & hosting

---

## 📁 Project Structure (Simplified)

```txt
src/
│── app/
│   └── page.tsx        # Transactions page
│
│── components/
│   └── pagination.tsx  # Reusable pagination component
│
│── data/
│   └── mockData.ts     # Mock transaction data & types
│
```

---

## 🚀 Getting Started Locally

### 1️⃣ Clone the repository

```bash
git clone https://github.com/V4vamp/ree-test.git
cd ree-test
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the development server

```bash
npm run dev
```

Open 👉 `http://localhost:3000`

---

## 📊 How the Transactions Page Works

### 🔹 Data Handling

* Transactions are loaded from a **mock data file**
* Each transaction includes:

  * `transactionId`
  * `amount`
  * `status`
  * `date`

### 🔹 Filtering

* Users can filter transactions by status:

  * All
  * Success
  * Pending
  * Failed
* Filtering is optimized using `useMemo` to avoid unnecessary recalculations.

### 🔹 Pagination

* Pagination is handled client-side.
* Users can navigate through pages using a reusable `Pagination` component.
* Page state resets automatically when a new filter is applied.

### 🔹 Currency Formatting

* Amounts are formatted using the **Intl API**:

```ts
Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
});
```

* Ensures correct ₦ formatting and localization.

### 🔹 Responsive Design

* **Desktop:** Structured table layout
* **Mobile:** Card-based layout for better readability
* Tailwind utility classes handle all responsiveness.

---

## 🤔 Why Next.js Instead of Plain React?

Although this project could work with a standard React setup, **Next.js was intentionally chosen** for the following reasons:

* ⚡ **Built-in performance optimizations**
* 🧠 **Clear routing structure** without extra libraries
* 🔒 **Scalable architecture** for future features like authentication or server data
* 🚀 **Seamless Vercel deployment**
* 🧩 Ability to easily introduce:

  * Server Components
  * API routes
  * SEO optimizations
  * Static or dynamic rendering strategies

Choosing Next.js keeps the project **future-ready**, even as requirements grow.

---

## Future Improvements & Features

Here are some planned and possible enhancements:

### Functionality

* Search by Transaction ID
* Date range filtering
* Sorting (by amount or date)
* Server-side pagination
* Real API integration

### UI/UX

* Skeleton loaders
* Empty & error states
* Dark mode support
* Animations with Framer Motion

### Quality & Performance

* Unit and integration tests
* Accessibility improvements (ARIA)
* Performance profiling

### Advanced Features

* Authentication & user roles
* Export transactions (CSV / PDF)
* Admin dashboard analytics

---

## 👤 Author

**Muhammad Mukhtar**
Frontend-focused Full Stack Engineer
Passionate about building clean, scalable, and user-friendly interfaces.

---
