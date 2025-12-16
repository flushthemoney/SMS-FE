# Student Management System

Backend built using ASP.NET Core | Frontend built with Angular

## Prerequisites

- .NET 10.0 SDK
- Node.js v18+
- SQL Server (LocalDB or Express)

## Backend Setup (ASP.NET Core API)

1. **Navigate to the API folder**

   ```bash
   cd StudentManagementAPI
   ```

2. **Restore dependencies**

   ```bash
   dotnet restore
   ```

3. **Update database**

   ```bash
   dotnet ef database update
   ```

4. **Run the API**

   ```bash
   dotnet run
   ```

   The API will run at `https://localhost:5001`

### Database

- **Connection String**: `Server=(localdb)\\mssqllocaldb;Database=StudentManagementDB;Trusted_Connection=true;`

### API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/students` - Get all students (requires auth)
- `GET /api/students/{id}` - Get student by ID (requires auth)
- `POST /api/students` - Create student (requires auth)
- `PUT /api/students/{id}` - Update student (requires auth)
- `DELETE /api/students/{id}` - Delete student (requires auth)

> All student endpoints require JWT token authentication

## Frontend Setup (Angular)

1. **Navigate to the frontend folder**

   ```bash
   cd angular-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

   The frontend will be available at `http://localhost:4200`

## Running Both Together

### Terminal 1: Start Backend

```bash
cd StudentManagementAPI
dotnet run
```

### Terminal 2: Start Frontend

```bash
cd angular-app
npm start
```

Both applications will start automatically. The frontend at `http://localhost:4200` will communicate with the backend at `https://localhost:5001`.

## Features

- **User Registration**: Create new user accounts
- **User Authentication**: JWT-based login
- **Student Management**: Full CRUD operations (Create, Read, Update, Delete)
- **Responsive Design**: Works on desktop and mobile
- **Protected Routes**: Student features require authentication

## Test the Application

1. Go to `http://localhost:4200`
2. Register a new account or use existing credentials
3. Login with your credentials
4. Add, edit, and delete students from the dashboard

## Project Structure

```
SMS-FE/
├── StudentManagementAPI/       ← Backend (ASP.NET Core)
│   ├── Controllers/
│   ├── Models/
│   ├── Services/
│   ├── Data/
│   └── Migrations/
└── angular-app/                ← Frontend (Angular)
    ├── src/
    │   ├── components/
    │   ├── services/
    │   ├── interceptors/
    │   └── guards/
    └── package.json
```

## Technologies

- **Backend**: ASP.NET Core 10.0, Entity Framework Core, JWT Authentication, SQL Server
- **Frontend**: Angular 18, TypeScript, RxJS, Angular Forms
