# JewelCraft — Design & Order Custom Jewellery Online

## Overview

JewelCraft is a full-stack web application where customers design personalized jewellery (rings, pendants, bracelets, earrings) by choosing materials, shapes, stones, sizes, engraving text, and fingerprint images. The platform provides real-time 3D preview and dynamic pricing.

**Tech Stack:**
- **Backend:** ASP.NET Core 8 Web API + Entity Framework Core 8 + SQL Server
- **Frontend:** Angular 18 + Three.js (3D previews) + CSS
- **Storage:** Local file storage (dev) / Azure Blob (prod) for fingerprint images
- **Testing:** Swagger/Postman (API), browser-based (UI)

---

## User Review Required

> [!NOTE]
> **Frontend Framework:** Using **Angular 18** with standalone components, as confirmed by the team. Three.js is used for 3D jewellery previews.

> [!IMPORTANT]
> **Database:** This plan uses **SQL Server Express (LocalDB)** for development. Students need to install SQL Server Express. Confirm if SQLite should be used instead for easier setup.

> [!WARNING]
> **3D Preview Scope:** Full photorealistic 3D rendering of jewellery requires significant 3D asset creation. For the MVP, we'll implement a **parametric 3D preview** using Three.js with procedurally generated geometry (torus for rings, sphere for pendants, etc.) with material textures. This is achievable within the sprint timeline.

> [!IMPORTANT]
> **Fingerprint Processing:** Real fingerprint-to-engraving conversion requires specialized image processing. The MVP will implement **image upload, quality validation (resolution/format), and display** — not actual CNC-ready fingerprint processing.

---

## Open Questions

1. **Authentication Provider:** Should we use ASP.NET Identity with JWT tokens, or integrate with an external provider (Google/Microsoft OAuth)?  
   *Plan assumes: ASP.NET Identity with JWT tokens.*

2. **Payment Gateway:** Which payment gateway to integrate (Stripe, Razorpay, PayPal)?  
   *Plan assumes: Mock payment service for MVP, structured for easy Stripe integration.*

3. **Email Service:** Should we use SendGrid, SMTP, or a mock for development?  
   *Plan assumes: Mock email service with console logging for dev.*

4. **Deployment Target:** Azure App Service, AWS, or local-only for now?  
   *Plan assumes: Local development only for initial sprints.*

---

## Architecture

```mermaid
graph TB
    subgraph Frontend ["Frontend (Angular 18)"]
        UI[Angular Components]
        ThreeJS[Three.js 3D Preview]
        State[Angular Services / RxJS]
    end

    subgraph Backend ["Backend (ASP.NET Core 8)"]
        API[Web API Controllers]
        Services[Business Logic Services]
        EF[Entity Framework Core]
        Auth[JWT Authentication]
    end

    subgraph Database ["Data Layer"]
        SQL[(SQL Server)]
        FileStore[File Storage]
    end

    UI --> API
    ThreeJS --> UI
    State --> UI
    API --> Services
    Services --> EF
    Services --> FileStore
    EF --> SQL
    Auth --> API
```

### Database Schema

```mermaid
erDiagram
    Users ||--o{ Orders : places
    Users ||--o{ SavedDesigns : saves
    Users ||--o{ CartItems : has

    JewelleryTypes ||--o{ SavedDesigns : categorizes
    Materials ||--o{ SavedDesigns : uses
    Stones ||--o{ SavedDesigns : features

    SavedDesigns ||--o{ CartItems : added_to
    CartItems }o--|| Orders : belongs_to
    Orders ||--o{ OrderItems : contains
    Orders ||--o{ OrderStatusHistory : tracks

    Users {
        int Id PK
        string Email
        string PasswordHash
        string FirstName
        string LastName
        string Phone
        datetime CreatedAt
    }

    JewelleryTypes {
        int Id PK
        string Name
        string Description
        string IconUrl
    }

    Materials {
        int Id PK
        string Name
        decimal PricePerGram
        string ColorHex
        string TextureUrl
    }

    Stones {
        int Id PK
        string Name
        string Type
        decimal BasePricePerCarat
        string ColorOptions
    }

    SavedDesigns {
        int Id PK
        int UserId FK
        int JewelleryTypeId FK
        int MaterialId FK
        int StoneId FK
        string ShapeStyle
        decimal Size
        string EngravingText
        string FingerprintImageUrl
        decimal StoneSize
        string StoneColor
        string StonePlacement
        decimal CalculatedPrice
        string PreviewImageUrl
        bool IsTemporary
        datetime CreatedAt
        datetime UpdatedAt
    }

    CartItems {
        int Id PK
        int UserId FK
        int SavedDesignId FK
        int Quantity
        datetime AddedAt
    }

    Orders {
        int Id PK
        int UserId FK
        string OrderNumber
        decimal TotalAmount
        string Status
        string ShippingAddress
        string PaymentStatus
        string PaymentId
        datetime OrderDate
    }

    OrderItems {
        int Id PK
        int OrderId FK
        int SavedDesignId FK
        int Quantity
        decimal UnitPrice
    }

    OrderStatusHistory {
        int Id PK
        int OrderId FK
        string Status
        string Notes
        datetime ChangedAt
    }
```

---

## Product Backlog — Epics & User Stories

### Epic 1: User Authentication & Profile Management
**Assigned to: Intern 1 (Backend) + Intern 4 (Frontend)**

| ID | User Story | Subtasks | Est. Hours |
|----|-----------|----------|------------|
| US-1.1 | As a customer, I want to register an account so I can save my designs | 1. Create User entity & migration (2h) 2. Build Registration API endpoint (2h) 3. Build Registration UI form with validation (2h) | 6h |
| US-1.2 | As a customer, I want to log in so I can access my saved designs | 1. Implement JWT token generation (2h) 2. Build Login API endpoint (2h) 3. Build Login UI with auth context (2h) | 6h |
| US-1.3 | As a customer, I want to view/edit my profile | 1. Build Profile API (GET/PUT) (2h) 2. Build Profile UI page (2h) 3. Add password change functionality (2h) | 6h |
| US-1.4 | As a customer, I want to see my order history in a dashboard | 1. Build Order History API (2h) 2. Build Dashboard UI with order list (2h) 3. Add order detail view with tracking (2h) | 6h |

---

### Epic 2: Jewellery Catalog & Material Management
**Assigned to: Intern 2 (Backend)**

| ID | User Story | Subtasks | Est. Hours |
|----|-----------|----------|------------|
| US-2.1 | As a customer, I want to see available jewellery types | 1. Create JewelleryType entity & seed data (2h) 2. Build JewelleryType API (CRUD) (2h) 3. Add image/icon support (2h) | 6h |
| US-2.2 | As a customer, I want to see available materials with prices | 1. Create Material entity & seed data (2h) 2. Build Material API with pricing (2h) 3. Add material texture references (2h) | 6h |
| US-2.3 | As a customer, I want to browse available stones | 1. Create Stone entity & seed data (2h) 2. Build Stone API with filters (2h) 3. Add stone color/size options (2h) | 6h |

---

### Epic 3: Jewellery Customization Engine
**Assigned to: Intern 3 (Frontend 3D) + Intern 2 (Backend pricing)**

| ID | User Story | Subtasks | Est. Hours |
|----|-----------|----------|------------|
| US-3.1 | As a customer, I want to select a jewellery type to start customizing | 1. Build jewellery type selection UI (2h) 2. Create customization wizard layout (2h) 3. Add step navigation (2h) | 6h |
| US-3.2 | As a customer, I want to choose material for my jewellery | 1. Build material selector component (2h) 2. Add material preview swatches (2h) 3. Connect to pricing API (2h) | 6h |
| US-3.3 | As a customer, I want to select shape and style variants | 1. Define shape options per jewellery type (2h) 2. Build shape selector UI (2h) 3. Update 3D preview on shape change (2h) | 6h |
| US-3.4 | As a customer, I want to add stones to my jewellery | 1. Build stone selection UI (type/size/color) (2h) 2. Add stone placement selector (2h) 3. Update 3D preview with stones (2h) | 6h |
| US-3.5 | As a customer, I want to specify size/dimensions | 1. Build size selector (ring size chart, bracelet length) (2h) 2. Add dimension validation (2h) 3. Update 3D model scale (2h) | 6h |
| US-3.6 | As a customer, I want to add engraving text | 1. Build engraving text input with preview (2h) 2. Add font/style selection (2h) 3. Validate engraving text length/characters (2h) | 6h |
| US-3.7 | As a customer, I want to upload a fingerprint for engraving | 1. Build fingerprint upload component (2h) 2. Add image quality validation (resolution, format) (2h) 3. Build fingerprint preview overlay (2h) | 6h |

---

### Epic 4: 3D Preview Engine
**Assigned to: Intern 3 (Frontend 3D specialist)**

| ID | User Story | Subtasks | Est. Hours |
|----|-----------|----------|------------|
| US-4.1 | As a customer, I want to see a real-time 3D preview of my ring | 1. Set up Three.js scene with lighting (2h) 2. Create parametric ring geometry (torus) (2h) 3. Add material textures (gold, silver, etc.) (2h) | 6h |
| US-4.2 | As a customer, I want to see 3D previews for pendant/bracelet/earring | 1. Create pendant geometry (2h) 2. Create bracelet geometry (2h) 3. Create earring geometry (2h) | 6h |
| US-4.3 | As a customer, I want to rotate and zoom the 3D preview | 1. Add OrbitControls (2h) 2. Add zoom limits and auto-rotation (2h) 3. Add responsive canvas sizing (2h) | 6h |
| US-4.4 | As a customer, I want to see stones reflected in the 3D preview | 1. Create stone geometry (faceted sphere) (2h) 2. Add stone placement logic on jewellery (2h) 3. Add stone material with refraction (2h) | 6h |

---

### Epic 5: Dynamic Pricing Engine
**Assigned to: Intern 2 (Backend)**

| ID | User Story | Subtasks | Est. Hours |
|----|-----------|----------|------------|
| US-5.1 | As a customer, I want to see price update in real-time as I customize | 1. Build pricing calculation service (2h) 2. Build Pricing API endpoint (2h) 3. Connect frontend to pricing API (2h) | 6h |
| US-5.2 | As an admin, I want pricing to account for material weight, stone quality, and features | 1. Implement material weight calculation by type/size (2h) 2. Implement stone pricing by carat/quality (2h) 3. Implement engraving complexity pricing (2h) | 6h |

---

### Epic 6: Shopping Cart & Checkout
**Assigned to: Intern 1 (Backend) + Intern 5 (Frontend)**

| ID | User Story | Subtasks | Est. Hours |
|----|-----------|----------|------------|
| US-6.1 | As a customer, I want to add my customized design to a cart | 1. Build CartItem entity & API (2h) 2. Build Add-to-Cart UI button/flow (2h) 3. Build Cart page with item list (2h) | 6h |
| US-6.2 | As a customer, I want to see order summary before checkout | 1. Build order summary component (2h) 2. Show all customization details (2h) 3. Show price breakdown (2h) | 6h |
| US-6.3 | As a customer, I want to complete payment and place order | 1. Build Order entity & API (2h) 2. Build mock payment service (2h) 3. Build checkout UI flow (2h) | 6h |
| US-6.4 | As a customer, I want to receive an order confirmation email | 1. Build email service interface (2h) 2. Create email templates (2h) 3. Trigger email on order placement (2h) | 6h |

---

### Epic 7: Design Management
**Assigned to: Intern 5 (Frontend) + Intern 1 (Backend)**

| ID | User Story | Subtasks | Est. Hours |
|----|-----------|----------|------------|
| US-7.1 | As a customer, I want to save my current design | 1. Build SavedDesign entity & API (2h) 2. Build Save Design UI button (2h) 3. Auto-save temporary designs for logged-in users (2h) | 6h |
| US-7.2 | As a customer, I want to view and load my saved designs | 1. Build Saved Designs list API (2h) 2. Build My Designs gallery page (2h) 3. Add load/edit/delete actions (2h) | 6h |

---

### Epic 8: Landing Page & Navigation
**Assigned to: Intern 4 (Frontend) + Intern 5 (Frontend)**

| ID | User Story | Subtasks | Est. Hours |
|----|-----------|----------|------------|
| US-8.1 | As a visitor, I want to see an attractive landing page | 1. Design hero section with CTA (2h) 2. Build featured designs section (2h) 3. Add responsive navigation bar (2h) | 6h |
| US-8.2 | As a visitor, I want smooth navigation across pages | 1. Set up Angular Router with lazy loading (2h) 2. Build navigation menu with auth state (2h) 3. Add footer and breadcrumbs (2h) | 6h |

---

## Sprint Plan (5 Interns, 2-Week Sprints)

> Each intern works ~30 hours/week = 60 hours/sprint. Each user story = ~6 hours.

### Sprint 1: Foundation & Core Setup (Week 1-2)

| Intern | User Stories | Focus |
|--------|-------------|-------|
| **Intern 1** (Backend Lead) | US-1.1, US-1.2, US-6.1 | Auth APIs, Cart API, DB setup |
| **Intern 2** (Backend Data) | US-2.1, US-2.2, US-2.3, US-5.1 | Catalog APIs, Pricing engine |
| **Intern 3** (3D Frontend) | US-4.1, US-4.3 | Three.js scene setup, Ring preview |
| **Intern 4** (Frontend UI) | US-8.1, US-8.2, US-1.1 (UI) | Landing page, Navigation, Register UI |
| **Intern 5** (Frontend UI) | US-3.1, US-3.2, US-1.2 (UI) | Customization wizard start, Login UI |

### Sprint 2: Customization & Preview (Week 3-4)

| Intern | User Stories | Focus |
|--------|-------------|-------|
| **Intern 1** | US-1.3, US-7.1 | Profile API, Save Design API |
| **Intern 2** | US-5.2 | Advanced pricing logic |
| **Intern 3** | US-4.2, US-4.4 | All jewellery 3D models, Stones |
| **Intern 4** | US-3.3, US-3.4 | Shape selector, Stone selector UI |
| **Intern 5** | US-3.5, US-3.6 | Size selector, Engraving UI |

### Sprint 3: Cart, Orders & Advanced Features (Week 5-6)

| Intern | User Stories | Focus |
|--------|-------------|-------|
| **Intern 1** | US-6.3, US-6.4 | Order API, Email service |
| **Intern 2** | Bug fixes, API optimization | Performance tuning |
| **Intern 3** | US-3.7 | Fingerprint upload & preview |
| **Intern 4** | US-6.2, US-7.2 | Order summary, Saved designs gallery |
| **Intern 5** | US-6.1 (UI), US-6.2 | Cart UI, Checkout flow |

### Sprint 4: Dashboard, Polish & Testing (Week 7-8)

| Intern | User Stories | Focus |
|--------|-------------|-------|
| **Intern 1** | US-1.4 | Order history API, Tracking |
| **Intern 2** | Integration testing | End-to-end API tests |
| **Intern 3** | 3D polish, performance | Preview optimization |
| **Intern 4** | US-1.4 (UI) | Dashboard UI |
| **Intern 5** | UI polish, responsive design | Cross-browser testing |

---

## Proposed Changes

### Backend (.NET 8 Web API)

#### [NEW] `backend/JewelCraft.API/` — ASP.NET Core Web API project

**Structure:**
```
backend/JewelCraft.API/
├── Controllers/
│   ├── AuthController.cs
│   ├── JewelleryTypesController.cs
│   ├── MaterialsController.cs
│   ├── StonesController.cs
│   ├── DesignsController.cs
│   ├── CartController.cs
│   ├── OrdersController.cs
│   └── PricingController.cs
├── Models/
│   ├── Entities/
│   │   ├── User.cs
│   │   ├── JewelleryType.cs
│   │   ├── Material.cs
│   │   ├── Stone.cs
│   │   ├── SavedDesign.cs
│   │   ├── CartItem.cs
│   │   ├── Order.cs
│   │   ├── OrderItem.cs
│   │   └── OrderStatusHistory.cs
│   └── DTOs/
│       ├── Auth/
│       ├── Design/
│       ├── Cart/
│       ├── Order/
│       └── Pricing/
├── Data/
│   ├── JewelCraftDbContext.cs
│   └── SeedData.cs
├── Services/
│   ├── IAuthService.cs / AuthService.cs
│   ├── IPricingService.cs / PricingService.cs
│   ├── IDesignService.cs / DesignService.cs
│   ├── IOrderService.cs / OrderService.cs
│   ├── IEmailService.cs / EmailService.cs
│   └── IFileStorageService.cs / FileStorageService.cs
├── Program.cs
├── appsettings.json
└── JewelCraft.API.csproj
```

---

### Frontend (Angular 18 + Three.js)

#### [NEW] `frontend/` — Angular 18 application (standalone components)

**Structure:**
```
frontend/
├── public/
│   └── images/              # Test product images
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar/       # NavbarComponent (auth-aware, cart badge)
│   │   │   └── footer/       # FooterComponent
│   │   ├── pages/
│   │   │   ├── home/         # Landing page with hero & CTA
│   │   │   ├── login/        # Login form
│   │   │   ├── register/     # Registration form
│   │   │   ├── customize/    # 7-step customization wizard
│   │   │   ├── cart/         # Shopping cart
│   │   │   ├── checkout/     # Order placement & confirmation
│   │   │   └── dashboard/    # Orders, saved designs, profile
│   │   ├── services/
│   │   │   ├── auth.service.ts    # JWT auth + BehaviorSubject
│   │   │   └── api.service.ts     # All API calls
│   │   ├── models/
│   │   │   └── models.ts          # TypeScript interfaces & constants
│   │   ├── guards/
│   │   │   └── auth.guard.ts      # Route protection
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts # JWT header injection
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts          # Lazy-loaded routes
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   ├── styles.css                 # Global design system
│   ├── index.html
│   └── main.ts
├── angular.json
├── tsconfig.json
└── package.json
```

---

### Documentation

#### [NEW] `docs/SETUP.md` — Installation & setup instructions
#### [NEW] `docs/USER_STORIES.md` — Complete user stories document
#### [NEW] `docs/API_REFERENCE.md` — API endpoint documentation

---

## Verification Plan

### Automated Tests
- Run `dotnet build` to verify backend compiles
- Run `ng serve` to verify Angular frontend starts at `http://localhost:4200`
- Test API endpoints via Swagger UI at `https://localhost:5001/swagger`
- Browser test: Navigate through customization wizard flow

### Manual Verification
1. Register a new user account
2. Log in and navigate to the customizer
3. Select jewellery type → material → shape → stone → size → engraving
4. Verify 3D preview updates with each change
5. Verify price updates dynamically
6. Add to cart and view cart
7. Complete checkout flow
8. View order in dashboard
