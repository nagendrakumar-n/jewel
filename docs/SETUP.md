# JewelCraft — Setup & Installation Guide

## Prerequisites

### 1. .NET SDK 8.0+
- Download: https://dotnet.microsoft.com/download/dotnet/8.0
- Verify: `dotnet --version` (should show 8.0.x)

### 2. SQL Server Express / LocalDB
- **Option A (Recommended for Dev):** SQL Server Express LocalDB (comes with Visual Studio)
- **Option B:** SQL Server 2022 Express: https://www.microsoft.com/en-us/sql-server/sql-server-downloads
- Verify: `sqllocaldb info` or connect via SSMS

### 3. SQL Server Management Studio (SSMS)
- Download: https://learn.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms
- Use to view/manage your database

### 4. Node.js 18+
- Download: https://nodejs.org/ (LTS version recommended)
- Verify: `node --version` (should show 18.x or higher)
- Verify npm: `npm --version`

### 5. Visual Studio 2022 or VS Code
- **Visual Studio 2022:** https://visualstudio.microsoft.com/ (Community Edition is free)
  - Workloads: "ASP.NET and web development" + ".NET desktop development"
- **VS Code:** https://code.visualstudio.com/
  - Extensions: C# Dev Kit, ESLint, Prettier, Thunder Client

### 6. Git
- Download: https://git-scm.com/downloads
- Verify: `git --version`

---

## Project Structure

```
jewel/
├── backend/
│   └── JewelCraft.API/          # ASP.NET Core 8 Web API
├── frontend/                     # Angular 18 + Three.js
├── docs/                         # Documentation
│   ├── SETUP.md                  # This file
│   ├── USER_STORIES.md           # Product backlog
│   └── API_REFERENCE.md          # API documentation
└── README.md
```

---

## Backend Setup

### Step 1: Navigate to backend
```powershell
cd e:\jewel\backend\JewelCraft.API
```

### Step 2: Restore NuGet packages
```powershell
dotnet restore
```

### Step 3: Install EF Core Tools (if not installed)
```powershell
dotnet tool install --global dotnet-ef
```

### Step 4: Update the connection string
Edit `appsettings.json` and update the connection string if needed:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=JewelCraftDb;Trusted_Connection=True;MultipleActiveResultSets=true"
  }
}
```

> **For SQL Server Express (not LocalDB):**
> ```
> "Server=.\\SQLEXPRESS;Database=JewelCraftDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True"
> ```

### Step 5: Create the database (EF Core Migrations)
```powershell
dotnet ef migrations add InitialCreate
dotnet ef database update
```

### Step 6: Run the backend
```powershell
dotnet run
```

The API will start at:
- **HTTPS:** https://localhost:5001
- **HTTP:** http://localhost:5000
- **Swagger UI:** https://localhost:5001/swagger

---

## Frontend Setup

### Step 1: Navigate to frontend
```powershell
cd e:\jewel\frontend
```

### Step 2: Install dependencies
```powershell
npm install
```

### Step 3: Install Angular CLI globally (if not installed)
```powershell
npm install -g @angular/cli
```

### Step 4: Start the development server
```powershell
ng serve
```

The app will start at: **http://localhost:4200**

---

## Running Both Together

Open two terminals:

**Terminal 1 — Backend:**
```powershell
cd e:\jewel\backend\JewelCraft.API
dotnet run
```

**Terminal 2 — Frontend:**
```powershell
cd e:\jewel\frontend
ng serve
```

---

## Default Test Accounts

After running the app, seed data creates sample catalog entries. Register a new account through the UI to start designing.

---

## API Testing with Swagger

1. Start the backend
2. Open https://localhost:5001/swagger in your browser
3. Use the "Authorize" button with a JWT token obtained from the `/api/auth/login` endpoint

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `dotnet` not recognized | Add .NET SDK to PATH, restart terminal |
| `node` not recognized | Add Node.js to PATH, restart terminal |
| SQL Server connection failed | Ensure SQL Server service is running. Check connection string. |
| CORS errors in browser | Backend is configured to allow `http://localhost:4200`. Ensure frontend runs on that port. |
| Port 5001 in use | Change port in `backend/Properties/launchSettings.json` |
| EF migrations fail | Ensure `dotnet-ef` tool is installed globally |

---

## IDE Setup for Team

### Visual Studio 2022
1. Open `backend/JewelCraft.API/JewelCraft.API.csproj`
2. Set as startup project
3. Press F5 to run with debugging

### VS Code
1. Open `e:\jewel` folder
2. Install C# Dev Kit extension
3. Open terminal, navigate to `backend/JewelCraft.API`, run `dotnet run`
4. Open another terminal for frontend

---

## Useful Commands Reference

```powershell
# Backend
dotnet build                           # Build the project
dotnet run                             # Run the API
dotnet ef migrations add <Name>        # Create new migration
dotnet ef database update              # Apply migrations
dotnet ef database drop                # Drop database
dotnet watch run                       # Run with hot reload

# Frontend (Angular)
ng serve                               # Start dev server
ng build                               # Build for production
ng build --configuration=development   # Build for development
npm install -g @angular/cli            # Install Angular CLI
```
