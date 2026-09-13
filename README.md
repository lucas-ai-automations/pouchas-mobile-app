# Pouchas - Caffeine Pouch E-Shop Mobile App

A full-featured mobile e-commerce application for [Pouchas.lt](https://pouchas.lt) — a Lithuanian caffeine pouch brand. Built with React Native, Expo, and Shopify Storefront API.

## Features

**E-Commerce**
- Product catalog with search and category filtering
- Product detail pages with rich HTML descriptions
- Shopping cart with real-time Shopify sync
- Native checkout via Shopify WebView
- Order history for logged-in users

**Loyalty Program**
- Points system — earn 1 point per every €10 spent
- Progressive discount tiers (10% / 20% / 30%)
- Automatic discount application to cart via Shopify API
- Points history and tier progress tracking

**Caffeine Tracker**
- Daily caffeine intake tracking with animated SVG progress ring
- Brand-specific caffeine amounts (Iceberg, Glick, Camo, Niccos, R4ve)
- Daily limit warnings (400mg recommended)
- Monthly statistics with bar chart visualization
- Data persisted locally via AsyncStorage

**Authentication**
- Shopify Customer API login/registration
- Secure token storage with expo-secure-store
- Personalized profile with order access

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React Native + Expo SDK 54 |
| Language | TypeScript |
| Navigation | Expo Router (file-based) |
| Backend/API | Shopify Storefront API (GraphQL) |
| State | React Context |
| Storage | AsyncStorage, SecureStore |
| Animations | Animated API, react-native-svg |
| UI | Custom components, Ionicons |

## Project Structure

```
pouchas-app/
├── app/                    # Screens (file-based routing)
│   ├── (tabs)/             # Tab navigation (5 tabs)
│   │   ├── index.tsx       # Home
│   │   ├── products.tsx    # Product catalog
│   │   ├── cart.tsx        # Shopping cart
│   │   ├── tracker.tsx     # Caffeine tracker
│   │   └── profile.tsx     # User profile
│   ├── product/[handle].tsx  # Product detail (dynamic)
│   ├── checkout.tsx        # Shopify checkout WebView
│   ├── loyalty.tsx         # Loyalty program
│   ├── tracker-stats.tsx   # Monthly caffeine stats
│   └── ...
├── context/                # React Context providers
│   ├── AuthContext.tsx      # Authentication state
│   ├── CartContext.tsx      # Shopping cart state
│   ├── CaffeineContext.tsx  # Caffeine tracker state
│   └── LoyaltyContext.tsx   # Loyalty points state
├── services/
│   └── shopify.ts          # Shopify Storefront API client
├── constants/
│   └── theme.ts            # Design tokens
├── types/
│   └── index.ts            # TypeScript interfaces
└── assets/                 # Images, icons, fonts
```

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Fill in your Shopify Storefront API credentials in `.env`
5. Start the development server:
   ```bash
   npx expo start
   ```

## Environment Variables

| Variable | Description |
|----------|------------|
| `EXPO_PUBLIC_SHOPIFY_STORE_DOMAIN` | Shopify store domain |
| `EXPO_PUBLIC_SHOPIFY_STOREFRONT_TOKEN` | Storefront API access token |
| `EXPO_PUBLIC_SHOPIFY_API_VERSION` | API version (default: 2025-01) |

## Screenshots

*Coming soon*

## License

Private project. All rights reserved.
