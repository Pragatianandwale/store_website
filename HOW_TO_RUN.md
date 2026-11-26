# How to Run the Store Rating Application

## ✅ Quick Start (Easiest Method)

### Option 1: Use the Startup Script

**Simply double-click this file:**
```
start-app.bat
```

This will open two command windows:
- **Backend Server** (black window) - Running on port 5000
- **Frontend Server** (black window) - Running on port 3000

The browser should automatically open to http://localhost:3000

### Option 2: Manual Start

**Terminal 1 - Backend:**
```cmd
cd C:\Users\PRAGATI\Desktop\internshala\backend
node src\server.js
```

**Terminal 2 - Frontend:**
```cmd
cd C:\Users\PRAGATI\Desktop\internshala\frontend
npm start
```

## 🛑 How to Stop the Application

**Double-click this file:**
```
stop-app.bat
```

OR press `Ctrl+C` in both terminal windows.

## 🌐 Application URLs

- **Frontend (User Interface):** http://localhost:3000
- **Backend (API Server):** http://localhost:5000

## 🔑 Login Credentials

### Admin Account
- **Email:** admin@storerating.com
- **Password:** Admin@123
- **Can do:** Manage users, manage stores, view dashboard

### Normal User Account  
- **Email:** user1@example.com
- **Password:** Admin@123
- **Can do:** View stores, submit ratings, search stores

### Store Owner Account
- **Email:** owner1@stores.com
- **Password:** Admin@123
- **Can do:** View their store's ratings and average rating

### Or Create New Account
Click "Sign up here" on the login page to register as a new user.

## 📋 What to Test

### As Admin (admin@storerating.com):
1. View dashboard with statistics
2. Click "Users" → View all users, try filters and sorting
3. Click "Add User" → Create a new user (try all three roles)
4. Click "Stores" → View all stores
5. Click "Add Store" → Create a new store for a store owner
6. Change your password

### As Normal User (user1@example.com or signup):
1. View all stores
2. Search for stores by name or address
3. Submit a rating (1-5) for any store
4. Update your rating
5. Change your password

### As Store Owner (owner1@stores.com):
1. View your store's dashboard
2. See average rating
3. View list of users who rated your store
4. Change your password

## ⚠️ Troubleshooting

### "Port 3000 is already in use"
Solution: Run `stop-app.bat` first, then try again.

### "Database connection failed"
Solution: Make sure MySQL is running and password in `backend\.env` is correct.

### "Module not found" errors
Solution: 
```cmd
cd frontend
npm install
```

### Backend won't start
Solution:
```cmd
cd backend
npm install
```

### CSS files not loading
The issue has been fixed. If you still see it:
1. Close all terminal windows
2. Run `stop-app.bat`
3. Run `start-app.bat` again

## 📁 Project Structure

```
internshala/
├── start-app.bat          ← Double-click to start everything
├── stop-app.bat           ← Double-click to stop everything  
├── backend/               ← Express.js API server
│   ├── src/              ← Server code
│   ├── database/         ← SQL files
│   └── .env              ← Configuration
└── frontend/              ← React application
    ├── src/              ← React code
    └── public/           ← Static files
```

## 🎯 Testing Checklist

- [ ] Admin can login and view dashboard
- [ ] Admin can create users (all roles)
- [ ] Admin can create stores
- [ ] User can signup
- [ ] User can view and search stores
- [ ] User can submit ratings (1-5)
- [ ] User can update their ratings
- [ ] Store owner can view their ratings
- [ ] All users can change password
- [ ] Tables can be sorted (click headers)
- [ ] Filters work on user/store lists
- [ ] Logout works for all roles

## 📝 Notes

- Both servers must be running to use the application
- Backend runs on port 5000
- Frontend runs on port 3000
- MySQL must be running
- Database must be created and seeded (see README.md)

## 🆘 Need Help?

See these files for more information:
- `README.md` - Complete project documentation
- `QUICKSTART.md` - Detailed setup guide
- `TESTING_GUIDE.md` - Comprehensive testing instructions
- `backend/README.md` - Backend API documentation
- `frontend/README.md` - Frontend documentation

---

**Your application is ready to use!** 🚀
Just run `start-app.bat` and open http://localhost:3000 in your browser!
