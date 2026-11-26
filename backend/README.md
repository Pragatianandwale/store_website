# Store Rating Application - Backend

Backend API for the Store Rating Application built with Express.js and MySQL.

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create MySQL database:
```bash
mysql -u root -p
CREATE DATABASE store_rating_db;
exit;
```

3. Set up database schema:
```bash
mysql -u root -p store_rating_db < database/schema.sql
```

4. (Optional) Seed database with sample data:
```bash
mysql -u root -p store_rating_db < database/seed.sql
```

5. Configure environment variables:
```bash
copy .env.example .env
```

Edit `.env` file with your configuration:
```
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=store_rating_db
DB_PORT=3306

JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=24h

FRONTEND_URL=http://localhost:3000
```

## Running the Application

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## Default Login Credentials (After Seeding)

**Admin:**
- Email: admin@storerating.com
- Password: Admin@123

**Store Owner 1:**
- Email: owner1@stores.com
- Password: Admin@123

**Store Owner 2:**
- Email: owner2@stores.com
- Password: Admin@123

**Normal User 1:**
- Email: user1@example.com
- Password: Admin@123

**Normal User 2:**
- Email: user2@example.com
- Password: Admin@123

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new normal user
- `POST /api/auth/login` - Login (all roles)
- `POST /api/auth/change-password` - Change password (authenticated)

### Admin Routes
- `GET /api/admin/dashboard` - Get dashboard statistics
- `POST /api/admin/users` - Create user (any role)
- `GET /api/admin/users` - List all users (with filters)
- `GET /api/admin/users/:id` - Get user details
- `POST /api/admin/stores` - Create store
- `GET /api/admin/stores` - List all stores (with filters)
- `GET /api/admin/stores/:id` - Get store details

### User Routes
- `GET /api/stores` - List all stores
- `GET /api/stores/search?name=&address=` - Search stores
- `POST /api/ratings` - Submit rating
- `PUT /api/ratings/:id` - Update rating
- `GET /api/ratings/my-ratings` - Get user's ratings

### Store Owner Routes
- `GET /api/store-owner/dashboard` - Get dashboard with ratings
- `GET /api/store-owner/ratings` - List users who rated the store

## Validation Rules

- **Name**: 20-60 characters
- **Email**: Valid email format
- **Password**: 8-16 characters, at least one uppercase letter and one special character
- **Address**: Maximum 400 characters
- **Rating**: Integer between 1 and 5

## Project Structure

```
backend/
├── database/
│   ├── schema.sql          # Database schema
│   └── seed.sql            # Sample data
├── src/
│   ├── config/
│   │   └── db.js           # Database connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── adminController.js
│   │   ├── storeController.js
│   │   ├── ratingController.js
│   │   └── storeOwnerController.js
│   ├── middleware/
│   │   ├── auth.js         # JWT authentication
│   │   ├── authorize.js    # Role-based authorization
│   │   └── validate.js     # Input validation
│   ├── models/
│   │   ├── User.js
│   │   ├── Store.js
│   │   └── Rating.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── admin.js
│   │   ├── stores.js
│   │   ├── ratings.js
│   │   └── storeOwner.js
│   ├── utils/
│   │   ├── passwordUtils.js
│   │   └── tokenUtils.js
│   ├── app.js              # Express app setup
│   └── server.js           # Server entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control
- Input validation and sanitization
- SQL injection prevention (parameterized queries)
- CORS configuration
- Helmet.js security headers
- Environment variable protection

## Error Handling

The API returns consistent error responses:
```json
{
  "message": "Error description",
  "errors": [
    {
      "field": "fieldName",
      "message": "Validation error message"
    }
  ]
}
```

## Testing the API

You can test the API using tools like Postman, curl, or the frontend application.

Example - Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@storerating.com","password":"Admin@123"}'
```

Example - Get stores (authenticated):
```bash
curl -X GET http://localhost:5000/api/stores \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```
