# 💎 JewelCraft — Custom Jewellery Design Platform

A full-stack web application where customers design and order personalized jewellery
(rings, pendants, bracelets, earrings) with real-time 3D preview and dynamic pricing.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | ASP.NET Core 8 Web API, Entity Framework Core 8, SQL Server |
| **Frontend** | Angular 18, TypeScript, Three.js |
| **Auth** | JWT Bearer Tokens, BCrypt password hashing |
| **API Docs** | Swagger / OpenAPI |

## Quick Start

### Prerequisites
- .NET SDK 8.0+
- Node.js 18+
- SQL Server Express / LocalDB
- See [docs/SETUP.md](docs/SETUP.md) for detailed installation instructions

### Run Backend
```powershell
cd backend\JewelCraft.API
dotnet restore
dotnet run
# API: https://localhost:5001 | Swagger: https://localhost:5001/swagger
```

### Run Frontend
```powershell
cd frontend
npm install
ng serve
# App: http://localhost:4200
```

## Project Structure
```
jewel/
├── backend/JewelCraft.API/     # ASP.NET Core 8 Web API
│   ├── Controllers/            # API endpoints
│   ├── Models/                 # Entities and DTOs
│   ├── Services/               # Business logic
│   ├── Data/                   # DbContext and seed data
│   └── Program.cs              # App configuration
├── frontend/                   # Angular 18 + Three.js
│   └── src/app/
│       ├── components/         # Navbar, Footer
│       ├── pages/              # Home, Customize, Cart, etc.
│       ├── services/           # API and Auth services
│       ├── models/             # TypeScript interfaces
│       ├── guards/             # Auth route guard
│       └── interceptors/       # JWT auth interceptor
├── docs/
│   ├── SETUP.md                # Installation guide
│   └── USER_STORIES.md         # Product backlog
└── README.md
```

## Features
- 🎨 **7-Step Customization Wizard** — Type → Material → Shape → Stone → Size → Engraving → Fingerprint
- 💰 **Dynamic Pricing** — Real-time price breakdown based on selections
- 🔐 **User Authentication** — Register, login, JWT-based sessions
- 🛒 **Shopping Cart** — Add designs, manage quantities
- 📦 **Order Management** — Checkout, order history, status tracking
- 💾 **Save Designs** — Save and revisit designs from your dashboard
- 🖐️ **Fingerprint Upload** — Upload fingerprint images for custom engraving
- 📧 **Email Notifications** — Order confirmation (console logger in dev)

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/profile` | Yes | Get user profile |
| GET | `/api/jewellery-types` | No | List jewellery types |
| GET | `/api/materials` | No | List materials |
| GET | `/api/stones` | No | List gemstones |
| POST | `/api/pricing/calculate` | No | Calculate price |
| POST | `/api/designs` | Yes | Save a design |
| GET | `/api/designs` | Yes | List saved designs |
| POST | `/api/cart` | Yes | Add to cart |
| GET | `/api/cart` | Yes | View cart |
| POST | `/api/orders` | Yes | Place order |
| GET | `/api/orders` | Yes | Order history |
| POST | `/api/upload/fingerprint` | No | Upload fingerprint image |

## Scrum Team (5 Interns)
See [docs/USER_STORIES.md](docs/USER_STORIES.md) for the complete product backlog with sprint assignments.

## License
Internal project — All rights reserved.
