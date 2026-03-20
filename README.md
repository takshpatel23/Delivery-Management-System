# Delivery Management System

Full-stack web application for managing a delivery company: drivers, vehicles, routes, tasks, and a bank ledger.

## Stack

- **Backend:** ASP.NET Core 8 Web API, EF Core 8, SQL Server (LocalDB)
- **Frontend:** Angular 18, Angular Material, Chart.js

## Prerequisites

- .NET 8 SDK
- Node.js 18+
- SQL Server LocalDB (usually installed with Visual Studio or SQL Server Express)

## Run the application

### 1. Backend

```bash
cd backend
dotnet run
```

API runs at **http://localhost:5208**. Swagger UI: http://localhost:5208/swagger

The database is created automatically and seeded with dummy data on first run.

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

App runs at **http://localhost:4200**.

**Login:** Use any email and password (dummy auth for this project).

## Features

- **Dashboard:** Totals for drivers, vehicles, active tasks; income/expense summary; income vs expense chart; active vs completed tasks chart; recent routes and tasks.
- **Drivers / Vehicles / Routes / Tasks:** Full CRUD. Routes can assign a driver and vehicle.
- **Bank Ledger:** List entries, add/edit/delete, filter by type and date range.

## API overview

| Area        | Endpoints |
|------------|-----------|
| Dashboard  | `GET /api/Dashboard/stats` |
| Drivers    | `GET/POST /api/Drivers`, `GET/PUT/DELETE /api/Drivers/{id}` |
| Vehicles   | `GET/POST /api/Vehicles`, `GET/PUT/DELETE /api/Vehicles/{id}` |
| Routes     | `GET/POST /api/Routes`, `GET/PUT/DELETE /api/Routes/{id}`, `PUT /api/Routes/{id}/assign` |
| Tasks      | `GET/POST /api/Tasks`, `GET/PUT/DELETE /api/Tasks/{id}`, `PATCH /api/Tasks/{id}/status` |
| Bank ledger| `GET/POST /api/BankEntries`, `GET/PUT/DELETE /api/BankEntries/{id}`, `GET /api/BankEntries/ledger?groupBy=month|type` |

## Connection string

Default: `Server=(localdb)\\mssqllocaldb;Database=DeliveryDb;Trusted_Connection=True;`

Override in `backend/appsettings.json` under `ConnectionStrings:DefaultConnection` if needed.
