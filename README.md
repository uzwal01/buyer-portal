# Buyer Portal — TechKraft Take-Home Assessment

A full-stack real estate buyer portal built with the MERN stack. Users can register, log in, browse properties, and manage their favourites.

---

## Tech Stack

**Backend:** Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs  
**Frontend:** React (Vite), React Router, Axios

---

## Project Structure

```
buyer-portal/
├── backend/
│   ├── config/         # MongoDB connection
│   ├── controllers/    # Route logic (auth, users, properties, favourites)
│   ├── middleware/     # JWT auth middleware
│   ├── models/         # Mongoose models (User, Property)
│   ├── routes/         # Express routers
│   ├── seed.js         # DB seeder script
│   └── server.js       # Entry point
└── frontend/
    └── src/
        ├── api/        # Axios instance with auth interceptor
        ├── components/ # ProtectedRoute
        └── pages/      # Login, Dashboard
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- A MongoDB Atlas account (or local MongoDB)

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
```

Seed the database with sample properties:

```bash
node seed.js
```

Start the backend server:

```bash
npm run dev
```

Server runs at `http://localhost:5000`

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## API Endpoints

### Public

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT token |

### Protected (Bearer Token required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/me` | Get logged-in user's profile |
| GET | `/api/properties` | List all properties |
| GET | `/api/favourites` | Get user's favourite properties |
| POST | `/api/favourites/:propertyId` | Add a property to favourites |
| DELETE | `/api/favourites/:propertyId` | Remove a property from favourites |

---

## Example Flow

1. **Register** — POST `/api/auth/register` with `name`, `email`, `password`
2. **Login** — POST `/api/auth/login` with `email`, `password` → receive JWT token
3. **Browse** — GET `/api/properties` with `Authorization: Bearer <token>`
4. **Favourite** — POST `/api/favourites/:propertyId` to save a property
5. **Unfavourite** — DELETE `/api/favourites/:propertyId` to remove it
6. **View favourites** — GET `/api/favourites` to see saved properties

---

## Seed Data

Running `node seed.js` clears existing properties and inserts 9 sample listings across Kathmandu, Pokhara, Lalitpur, Bhaktapur, Nepalgunj, Birgunj, Banepa, Dolakha, and Chitwan — enough to test pagination on both the Favourites (3 per page) and All Properties (6 per page) sections.

---

## Security Notes

- Passwords are hashed with bcryptjs before storage — plain text passwords are never saved
- JWT tokens expire after 1 day
- All favourite routes are scoped to the authenticated user — users cannot access or modify each other's favourites


## ScreenShots

- Dashboard:
![alt text](./frontend/images/dashboard.png)

- Login/Register
![alt text](./frontend/images/login-register.png)