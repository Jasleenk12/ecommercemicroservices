# ShopEase - Microservices E-Commerce Platform

A lightweight, fully functional e-commerce application built with a microservices architecture. Suitable for university projects and GitHub portfolios.

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────────────────────────┐
│   Frontend  │────▶│  API Gateway │────▶│  auth-service    (port 3001)        │
│  (React)    │     │  (Express)   │     │  product-service (port 3002)        │
│  port 3000  │     │  port 4000   │     │  cart-service    (port 3003)        │
└─────────────┘     └──────────────┘     └──────────────────┬──────────────────┘
                                                              │
                                                     ┌────────▼────────┐
                                                     │    MongoDB      │
                                                     │   port 27017    │
                                                     └─────────────────┘
```

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React, Tailwind CSS, Vite           |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB                             |
| DevOps     | Docker, Docker Compose, GitHub Actions |

## Services

| Service          | Port | Description                              |
|------------------|------|------------------------------------------|
| frontend         | 3000 | React UI (talks only to API Gateway)     |
| api-gateway      | 4000 | Routing, JWT auth, CORS, logging         |
| auth-service     | 3001 | Register, login, JWT, bcrypt             |
| product-service  | 3002 | Product CRUD + seed data                 |
| cart-service     | 3003 | Add/remove/view cart                     |
| mongodb          | 27017| Database                                 |

## Features

- **Auth**: User registration, login, JWT tokens, bcrypt password hashing
- **Products**: List, view, create, update, delete (6 seeded products)
- **Cart**: Add items, remove items, view total, clear cart
- **API Gateway**: Single entry point, protected routes, request logging

## Quick Start

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose
- (Optional) Node.js 20+ for local development

### Run with Docker (recommended)

```bash
# Clone or navigate to the project
cd ecommerce-microservices

# Copy environment file (optional)
cp .env.example .env

# Build and start all services
docker compose up --build
```

Wait until all containers are running (~1-2 minutes on first build).

### Access the Application

| URL                          | Description        |
|------------------------------|--------------------|
| http://localhost:3000        | Frontend (Shop UI) |
| http://localhost:4000/health | API Gateway health |
| http://localhost:4000/api/products | Products API |

### Try It Out

1. Open http://localhost:3000
2. Click **Register** and create an account
3. Browse **Products** and click **Add to Cart**
4. Open **Cart** to view and manage items

## API Endpoints (via Gateway)

All requests go to `http://localhost:4000`

### Auth (public)
| Method | Endpoint              | Description  |
|--------|-----------------------|--------------|
| POST   | /api/auth/register    | Register user|
| POST   | /api/auth/login       | Login        |
| GET    | /api/auth/verify      | Verify token |

### Products
| Method | Endpoint              | Auth Required |
|--------|-----------------------|---------------|
| GET    | /api/products         | No            |
| GET    | /api/products/:id     | No            |
| POST   | /api/products         | Yes           |
| PUT    | /api/products/:id     | Yes           |
| DELETE | /api/products/:id     | Yes           |

### Cart (protected)
| Method | Endpoint                    | Description     |
|--------|-----------------------------|-----------------|
| GET    | /api/cart                   | View cart       |
| POST   | /api/cart/add               | Add to cart     |
| DELETE | /api/cart/remove/:productId | Remove item     |
| DELETE | /api/cart/clear             | Clear cart      |

## Project Structure

```
ecommerce-microservices/
├── .github/workflows/main.yml
├── docker-compose.yml
├── .env.example
├── README.md
├── frontend/                 # React + Tailwind
├── api-gateway/              # Express proxy + JWT
├── auth-service/             # Authentication
├── product-service/          # Product catalog
└── cart-service/             # Shopping cart
```

## Local Development (without Docker)

```bash
# Terminal 1 - MongoDB (or use Docker for Mongo only)
docker run -d -p 27017:27017 mongo:7

# Terminal 2-5 - Each service
cd auth-service && cp .env.example .env && npm install && npm run dev
cd product-service && cp .env.example .env && npm install && npm run dev
cd cart-service && cp .env.example .env && npm install && npm run dev
cd api-gateway && cp .env.example .env && npm install && npm run dev

# Terminal 6 - Frontend
cd frontend && cp .env.example .env && npm install && npm run dev
```

Update `.env` files to use `mongodb://localhost:27017/...` for local MongoDB.

## Running Tests

```bash
# Per service
cd auth-service && npm test
cd product-service && npm test
cd cart-service && npm test
cd api-gateway && npm test
cd frontend && npm test
```

## CI/CD

GitHub Actions workflow (`.github/workflows/main.yml`):

1. Installs dependencies for each service
2. Runs unit tests
3. Builds all Docker images with `docker compose build`

## Stop Services

```bash
docker compose down

# Remove volumes (clears database)
docker compose down -v
```

## Environment Variables

| Variable           | Service       | Description                    |
|--------------------|---------------|--------------------------------|
| JWT_SECRET         | auth, gateway | Shared secret for JWT signing  |
| MONGODB_URI        | all backends  | MongoDB connection string      |
| VITE_API_URL       | frontend      | API Gateway URL for browser    |
| FRONTEND_URL       | api-gateway   | CORS allowed origin            |

## License

MIT - Free for educational and portfolio use.
