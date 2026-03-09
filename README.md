# 🎋 SoiTrend — Bamboo Fiber Fashion

> Thời trang sợi tre thân thiện với môi trường / Eco-friendly bamboo fiber fashion

## Tech Stack
- **React 18** + TypeScript
- **Vite** (build tool)
- **Redux Toolkit** (state management)
- **React Router v6** (routing)
- **Axios** (HTTP client)
- **Tailwind CSS v4** (styling)

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → http://localhost:5173
```

## Project Structure

```
src/
├── store/
│   ├── store.ts
│   └── slices/
│       ├── cartSlice.ts       # Cart state + localStorage persistence
│       ├── productsSlice.ts   # Products + categories + pagination
│       └── ordersSlice.ts     # Create order + track order
├── services/api/
│   ├── axiosConfig.ts         # Axios instance (baseURL: localhost:5000/api)
│   ├── productService.ts
│   └── orderService.ts
├── components/
│   ├── common/                # Button, Input, Loading
│   ├── layout/                # Header, Footer
│   ├── product/               # ProductCard, ProductList
│   ├── cart/                  # CartItem, CartDrawer
│   └── checkout/              # CheckoutForm
├── pages/
│   ├── HomePage.tsx
│   ├── ProductsPage.tsx
│   ├── ProductDetailPage.tsx
│   ├── CartPage.tsx
│   ├── CheckoutPage.tsx
│   ├── OrderSuccessPage.tsx
│   └── OrderTrackingPage.tsx
├── utils/
│   ├── constants.ts           # API_BASE_URL, ORDER_STATUS
│   ├── formatCurrency.ts      # VND formatter, date formatter
│   └── validation.ts          # Checkout form validation
└── hooks/
    ├── useDebounce.ts
    └── useLocalStorage.ts
```

## API Connection

Backend chạy tại `http://localhost:5000/api`

Để thay đổi, sửa file `src/utils/constants.ts`:
```ts
export const API_BASE_URL = 'http://localhost:5000/api';
```

## CORS (Backend)

Backend cần cho phép origin `http://localhost:5173`:
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
        policy.WithOrigins("http://localhost:5173", "http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod());
});
```

## Features
- 🛒 Cart với animation + localStorage persistence
- 🔍 Search & filter sản phẩm (debounced)
- 📄 Phân trang
- ✅ Form validation (tiếng Việt + English)
- 💳 Checkout COD
- 📦 Order tracking theo mã đơn
- 📱 Responsive mobile-friendly
- 🎨 Bamboo theme (xanh lá + trắng)
- 🌍 Song ngữ Việt - Anh