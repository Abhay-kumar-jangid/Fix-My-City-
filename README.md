# Civic Issue Reporter

A full-stack web application for reporting and managing civic issues in your community. Built with React (Vite) frontend and Node.js/Express backend with MongoDB.

## Features

### User Features
- ✅ User signup/login with JWT authentication
- ✅ Report civic issues with images (1-3 images per issue)
- ✅ View all reported issues with status tracking
- ✅ Automatic status updates (refreshes every 30 seconds)
- ✅ Issue categories: Road, Streetlight, Water, Garbage, Other

### Admin Features
- ✅ Admin login with role-based authentication
- ✅ View all submitted issues
- ✅ Filter and sort issues by status, category, or date
- ✅ Update issue status (Pending → In Progress → Resolved)
- ✅ View detailed issue information with images

## Tech Stack

### Frontend
- React 18 with Vite
- TailwindCSS for styling
- React Router for navigation
- Axios for API calls
- Context API for state management

### Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT authentication
- Multer for file uploads
- bcrypt for password hashing
- CORS enabled

## Project Structure

```
civic-issue-reporter/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── issueController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── uploadMiddleware.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Issue.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── issueRoutes.js
│   │   ├── scripts/
│   │   │   └── seedAdmin.js
│   │   └── server.js
│   ├── uploads/
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── IssueCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── ReportIssue.jsx
│   │   │   ├── MyIssues.jsx
│   │   │   └── IssueDetail.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── lib/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory (copy from `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/civic_issue_reporter
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
CLIENT_URLS=http://localhost:5173

# Admin seed credentials
ADMIN_NAME=City Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

4. Make sure MongoDB is running on your system.

5. Seed the admin user:
```bash
npm run seed:admin
```

6. Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Issues
- `POST /api/issues` - Create a new issue (user only, requires authentication)
- `GET /api/issues/user/:userId` - Get all issues for a specific user
- `GET /api/issues` - Get all issues (admin only)
- `GET /api/issues/:issueId` - Get issue by ID
- `PUT /api/issues/:issueId/status` - Update issue status (admin only)

## Default Admin Credentials

After running the seed script, you can login with:
- Email: `admin@example.com`
- Password: `admin123`

**⚠️ Important:** Change these credentials in production!

## Usage

1. **User Registration/Login**: 
   - Sign up as a regular user or login with existing credentials
   - Admin users can login with the seeded credentials

2. **Report an Issue**:
   - Navigate to "Report Issue" in the dashboard
   - Fill in the issue details (title, description, category, location)
   - Upload 1-3 images
   - Submit the issue

3. **View Your Issues**:
   - Go to "My Issues" to see all your reported issues
   - Issues automatically refresh every 30 seconds to show status updates

4. **Admin Dashboard**:
   - Login as admin to access the admin dashboard
   - View all issues, filter by status/category, and sort by date
   - Click on any issue to view details and update status

## File Uploads

Images are stored locally in the `backend/uploads/` directory. In production, consider using cloud storage services like AWS S3, Cloudinary, or similar.

## Environment Variables

### Backend
- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRES_IN` - JWT expiration time
- `CLIENT_URLS` - Comma-separated list of allowed CORS origins

### Frontend
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Production Deployment

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Set up environment variables for production
3. Use a process manager like PM2 for the backend
4. Configure reverse proxy (nginx) if needed
5. Set up MongoDB Atlas or a production MongoDB instance
6. Use cloud storage for file uploads

## License

ISC

## Contributing

Feel free to submit issues and enhancement requests!


