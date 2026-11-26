# Store Rating Platform - Frontend

React-based frontend for the Store Rating Platform application.

## Tech Stack

- **Framework**: React 18
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Styling**: Plain CSS (no external UI libraries)

## Features

### Authentication
- User login and signup
- JWT-based authentication
- Role-based access control
- Password change functionality

### User Roles

#### System Administrator
- Dashboard with statistics (total users, stores, ratings)
- User management (add, view, filter, sort)
- Store management (add, view, filter, sort)
- View detailed user information including store ratings for store owners

#### Normal User
- Browse all stores
- Search stores by name or address
- Submit ratings (1-5) for stores
- Update their submitted ratings
- View overall store ratings and their own ratings

#### Store Owner
- Dashboard showing average store rating
- View list of users who rated their store
- View detailed rating information

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   └── axios.js              # Axios configuration with interceptors
│   ├── components/
│   │   ├── Layout.js             # Main layout wrapper
│   │   ├── Navbar.js             # Navigation bar
│   │   └── PrivateRoute.js       # Route protection component
│   ├── context/
│   │   └── AuthContext.js        # Authentication context
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── AdminDashboard.js
│   │   │   ├── UsersList.js
│   │   │   ├── UserDetail.js
│   │   │   ├── AddUser.js
│   │   │   ├── StoresList.js
│   │   │   ├── StoreDetail.js
│   │   │   └── AddStore.js
│   │   ├── user/
│   │   │   └── StoresList.js
│   │   ├── storeOwner/
│   │   │   └── StoreOwnerDashboard.js
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   └── ChangePassword.js
│   ├── styles/
│   │   ├── admin.css
│   │   ├── auth.css
│   │   ├── layout.css
│   │   ├── navbar.css
│   │   ├── storeOwner.css
│   │   └── user.css
│   ├── App.js                    # Main app component with routes
│   ├── index.js                  # Entry point
│   └── index.css                 # Global styles
└── package.json
```

## Setup Instructions

### Prerequisites
- Node.js 14+ and npm
- Backend API running on port 5000 (or configured port)

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

## Form Validations

The application implements the following validations as per requirements:

- **Name**: Minimum 20 characters, Maximum 60 characters
- **Email**: Standard email validation
- **Password**: 8-16 characters, must include at least one uppercase letter and one special character
- **Address**: Maximum 400 characters
- **Rating**: Integer between 1 and 5

## Features Implementation

### Sorting
All tables support sorting by clicking column headers. Click once for ascending order, twice for descending order.

### Filtering
Admin pages include filter inputs for:
- Name
- Email
- Address
- Role (for users list)

### Rating System
- Star-based rating display (1-5 stars)
- Number input for submitting ratings
- Visual feedback for filled/empty stars
- Real-time rating updates

### Responsive Design
- Mobile-friendly interface
- Responsive grid layouts
- Adaptive navigation menu

## API Integration

The frontend communicates with the backend API using Axios. Key endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `PUT /api/auth/change-password` - Change password

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/users` - List users with filters and sorting
- `GET /api/admin/users/:id` - User details
- `POST /api/admin/users` - Create user
- `GET /api/admin/stores` - List stores with filters and sorting
- `GET /api/admin/stores/:id` - Store details
- `POST /api/admin/stores` - Create store
- `GET /api/admin/store-owners` - List store owners

### User
- `GET /api/user/stores` - List stores with search
- `POST /api/user/ratings` - Submit or update rating

### Store Owner
- `GET /api/store-owner/dashboard` - Dashboard with ratings

## Available Scripts

### `npm start`
Runs the app in development mode.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm test`
Launches the test runner.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Security Features

- JWT token storage in localStorage
- Automatic token inclusion in API requests
- Route protection based on user roles
- Automatic logout on 401 responses
- Input sanitization and validation

## Best Practices Followed

- Component-based architecture
- Reusable components (Layout, PrivateRoute)
- Context API for state management
- Error handling with user feedback
- Loading states for async operations
- Form validation with real-time feedback
- Consistent code formatting
- Semantic HTML
- Accessible forms with labels
- CSS organization by feature/page

## Notes

- All styling is done with plain CSS as per requirements
- No external UI libraries (Bootstrap, Material-UI, etc.) are used
- Authentication tokens are stored in localStorage
- The app automatically redirects based on user role after login
