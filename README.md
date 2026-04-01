# E-Commerce Product Details and Cart Management System

A high-performance mobile application built with React Native and Node.js, demonstrating a seamless integration between a cross-platform frontend and a robust MySQL-backed RESTful API. This project serves as a comprehensive example of modern mobile e-commerce architecture, focusing on dynamic data fetching, state management, and persistent local storage.

## Project Overview

The system provides a sophisticated user interface for viewing product specifics and managing a shopping cart. It addresses critical mobile development challenges such as platform-specific network configuration (handling Android emulator loopback vs. iOS/web) and asynchronous data synchronization.

## Key Features

- **Dynamic Product Synchronization**: Fetches real-time product data from a centralized Express server.
- **Persistent Cart Management**: Implements recurring data persistence using AsyncStorage for a seamless offline-first user experience.
- **Context-Aware Networking**: Automatically detects environment configurations to bridge connections between mobile emulators and local development servers.
- **Premium UI/UX Design**: Utilizes a clean, card-based interface with elevated shadows, custom typography, and a refined color palette optimized for readability.
- **End-to-End Type Safety**: Structured database interactions using MySQL2 with promise-based execution.

## Technical Architecture

The following diagram illustrates the flow of data from the persistence layer to the user interface:

```mermaid
graph TD
    A[Mobile Client] -->|HTTP GET /product/:id| B[Express.js API]
    B -->|SQL Query| C[MySQL Database]
    C -->|Result Set| B
    B -->|JSON Response| A
    A -->|Add to Cart| D[AsyncStorage]
    D -->|Persistent State| A
```

## Tech Stack

### Frontend
- **Framework**: React Native (Expo SDK)
- **State Management**: React Hooks (useState, useEffect)
- **Persistence**: AsyncStorage
- **Layout**: StyleSheet with Flexbox and Safe Area integration

### Backend
- **Runtime**: Node.js
- **Server Framework**: Express.js
- **Database**: MySQL
- **ORM/Driver**: MySQL2 (Promise-based)
- **Middeleware**: CORS for cross-origin resource sharing

## Database Schema

The database architecture is optimized for retail operations, ensuring data integrity and fast retrieval.

```sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  image TEXT NOT NULL,
  title VARCHAR(180) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  description TEXT NOT NULL
);
```

## Installation and Setup

### Prerequisites
- Node.js (v16+)
- MySQL Server
- Expo Go app or Emulator (Android Studio/Xcode)

### Backend Configuration
1. Navigate to the `backend` directory.
2. Install dependencies: `npm install`.
3. Import `schema.sql` into your MySQL instance.
4. Update the database credentials in `server.js` if necessary.
5. Start the server: `node server.js`.

### Frontend Configuration
1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`.
3. Start the Expo development server: `npx expo start`.
4. Scan the QR code with Expo Go or run on an emulator.

## API Specification

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/product/:id` | GET | Returns detailed information for a specific product. |

## Professional Competencies Demonstrated

- **Full-Stack Integration**: Bridging mobile frontends with relational databases.
- **Asynchronous Programming**: Efficiently handling I/O operations in both JavaScript and SQL.
- **Infrastructure Adaptability**: Configuring networking protocols for heterogeneous development environments.
- **State Persistence Strategy**: Implementing reliable local storage solutions for business-critical data like shopping carts.

## Future Roadmap

- Implementation of a multi-product listing view with search and filter capabilities.
- Advanced state management using Redux Toolkit for complex cart transitions.
- Authentication layer using JWT (JSON Web Tokens) for personalized user accounts.
- Integration of a payment gateway (Stripe/PayPal) for complete checkout flow.
