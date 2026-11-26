# Store Rating Application

A full-stack web application that allows users to submit ratings for stores with role-based access control.

## Tech Stack

- **Backend**: Express.js
- **Database**: MySQL
- **Frontend**: React.js

## Features

### Three User Roles

1. **System Administrator**
   - Add new stores, users, and admin accounts
   - View dashboard with total users, stores, and ratings
   - Manage users with filtering and sorting
   - Manage stores with filtering and sorting
   - View detailed user and store information

2. **Normal User**
   - Sign up and login
   - View all registered stores
   - Search stores by name and address
   - Submit ratings (1-5) for stores
   - Modify submitted ratings
   - Change password

3. **Store Owner**
   - Login to platform
   - View average rating of their store
   - See list of users who rated their store
   - Change password

## Validation Rules

- **Name**: 20-60 characters
- **Email**: Standard email format
- **Password**: 8-16 characters with at least one uppercase letter and one special character
- **Address**: Maximum 400 characters
- **Rating**: Integer between 1 and 5

## Project Structure

```
internshala/
├── backend/                # Express.js backend
│   ├── database/          # SQL schema and seed files
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Request handlers
│   │   ├── middleware/    # Auth, validation, etc.
│   │   ├── models/        # Database models
│   │   ├── routes/        # API routes
│   │   ├── utils/         # Helper functions
│   │   ├── app.js         # Express app setup
│   │   └── server.js      # Server entry point
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── frontend/              # React frontend
│   ├── public/
│   ├── src/
│   │   ├── api/           # Axios configuration
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context
│   │   ├── pages/         # Page components
│   │   ├── styles/        # CSS files
│   │   ├── App.js
│   │   └── index.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
└── README.md              # This file
```

## Setup Instructions

### 1. Prerequisites

- Node.js (v14+)
- MySQL (v5.7+)
- npm or yarn

### 2. Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE store_rating_db;
exit;

# Import schema
mysql -u root -p store_rating_db < backend/database/schema.sql

# (Optional) Import seed data
mysql -u root -p store_rating_db < backend/database/seed.sql
```

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment variables
copy .env.example .env

# Edit .env with your MySQL credentials and JWT secret
# Update: DB_PASSWORD, JWT_SECRET, etc.

# Start backend server
npm start
```

Backend will run on `http://localhost:5000`

### 4. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Configure environment variables
copy .env.example .env

# Start frontend development server
npm start
```

Frontend will run on `http://localhost:3000`

## Default Login Credentials (After Seeding)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@storerating.com | Admin@123 |
| Store Owner 1 | owner1@stores.com | Admin@123 |
| Store Owner 2 | owner2@stores.com | Admin@123 |
| User 1 | user1@example.com | Admin@123 |
| User 2 | user2@example.com | Admin@123 |

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new normal user
- `POST /api/auth/login` - Login (all roles)
- `POST /api/auth/change-password` - Change password

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `POST /api/admin/users` - Create user
- `GET /api/admin/users` - List users
- `GET /api/admin/users/:id` - User details
- `POST /api/admin/stores` - Create store
- `GET /api/admin/stores` - List stores
- `GET /api/admin/stores/:id` - Store details

### User
- `GET /api/stores` - List all stores
- `GET /api/stores/search` - Search stores
- `POST /api/ratings` - Submit rating
- `PUT /api/ratings/:id` - Update rating
- `GET /api/ratings/my-ratings` - User's ratings

### Store Owner
- `GET /api/store-owner/dashboard` - Dashboard with ratings
- `GET /api/store-owner/ratings` - Ratings list

## Features Implemented

✅ Single login system for all user roles
✅ Role-based access control
✅ User registration (normal users only)
✅ Password change functionality
✅ Admin dashboard with statistics
✅ User management (create, list, filter, sort, view)
✅ Store management (create, list, filter, sort, view)
✅ Store rating system (1-5)
✅ Rating submission and modification
✅ Store search by name and address
✅ Store owner dashboard
✅ Form validations (frontend and backend)
✅ Sortable tables
✅ Secure authentication (JWT)
✅ Password hashing (bcrypt)
✅ SQL injection prevention
✅ Input validation and sanitization

## Security Features

- JWT token-based authentication
- Bcrypt password hashing
- Parameterized SQL queries
- Input validation on both frontend and backend
- Role-based authorization
- CORS configuration
- Helmet.js security headers

## Development Notes

- Backend uses Express.js with MySQL2 for database operations
- Frontend uses React with React Router for navigation
- Authentication state managed with React Context API
- Axios interceptors handle JWT token attachment
- All forms have client-side and server-side validation
- Tables support ascending/descending sorting
- Filters apply in real-time

## Production Deployment

1. Set `NODE_ENV=production` in backend .env
2. Update `FRONTEND_URL` in backend .env
3. Update `REACT_APP_API_URL` in frontend .env
4. Build frontend: `npm run build`
5. Serve build folder with a web server
6. Use process manager (PM2) for backend
7. Set up reverse proxy (nginx)
8. Use environment variables for secrets

## Troubleshooting

**Database connection failed:**
- Check MySQL is running
- Verify credentials in .env
- Ensure database exists

**CORS errors:**
- Check FRONTEND_URL in backend .env
- Verify axios baseURL in frontend

**Token expired:**
- Login again to get new token
- Check JWT_EXPIRES_IN setting

**Validation errors:**
- Name must be 20-60 characters
- Password needs uppercase + special character
- Rating must be 1-5

## License

This project was created as part of a coding challenge for Roxiler Systems.

## Contact

For questions or issues, please contact the development team.
