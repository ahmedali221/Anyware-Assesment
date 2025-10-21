# Anyware Software Fullstack Challenge

A comprehensive fullstack application built with React/TypeScript frontend and Node.js/Express backend, featuring a modern dashboard for managing courses, topics, quizzes, and announcements.

## 🚀 Project Overview

This project consists of two main components:
- **Frontend Dashboard** (`anyware-dashboard/`) - A React/TypeScript application with Material-UI
- **Backend API** (`backend/`) - A Node.js/Express server with MongoDB

## ✨ Features

### Dashboard Features
- 📊 **Dashboard Overview** - Statistics and analytics
- 📚 **Course Management** - Create and manage courses
- 📖 **Topic Management** - Organize course topics
- 🧠 **Quiz System** - Create and manage quizzes
- 📢 **Announcements** - Post and manage announcements
- 🌐 **Internationalization** - Multi-language support (English/Arabic)
- 🔐 **Authentication** - Secure user authentication
- 📱 **Responsive Design** - Mobile-friendly interface

### Backend Features
- 🔒 **JWT Authentication** - Secure token-based authentication
- 📊 **RESTful API** - Well-structured API endpoints
- 🗄️ **MongoDB Integration** - NoSQL database with Mongoose
- ✅ **Data Validation** - Joi validation for all endpoints
- 🛡️ **Security** - Helmet, CORS, rate limiting
- 📝 **Logging** - Morgan request logging

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Material-UI (MUI)** for UI components
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Axios** for API calls
- **i18next** for internationalization
- **Vite** for build tooling
- **Vitest** for testing

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Joi** for validation
- **bcryptjs** for password hashing
- **Helmet** for security headers
- **CORS** for cross-origin requests
- **Morgan** for logging

## 📁 Project Structure

```
anyware-software/
├── anyware-dashboard/          # Frontend React application
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Page components
│   │   ├── hooks/              # Custom React hooks
│   │   ├── services/           # API service functions
│   │   ├── store/              # Redux store and slices
│   │   ├── i18n/               # Internationalization
│   │   └── __tests__/          # Test files
│   ├── public/                 # Static assets
│   └── dist/                   # Build output
├── backend/                    # Backend Node.js application
│   ├── modules/                # Feature modules
│   │   ├── user/               # User management
│   │   ├── course/             # Course management
│   │   ├── topic/              # Topic management
│   │   ├── quiz/               # Quiz management
│   │   └── announcement/       # Announcement management
│   ├── server.js               # Main server file
│   └── seedAll.js              # Database seeding script
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd anyware-software
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../anyware-dashboard
   npm install
   ```

4. **Set up environment variables**
   
   Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/anyware_db
   JWT_SECRET=your-secret-key
   PORT=5000
   ```

5. **Seed the database**
   ```bash
   cd backend
   npm run seed:all
   ```

6. **Start the backend server**
   ```bash
   npm run dev
   ```

7. **Start the frontend development server**
   ```bash
   cd ../anyware-dashboard
   npm run dev
   ```

8. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - **Production Backend**: https://anyware-assignment-czvfu8che-ahmed-alis-projects-588ffe47.vercel.app

## 📚 API Documentation

**Base URL**: `https://anyware-assignment-czvfu8che-ahmed-alis-projects-588ffe47.vercel.app/api`

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

### Course Endpoints
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create a new course
- `GET /api/courses/:id` - Get course by ID
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Topic Endpoints
- `GET /api/topics` - Get all topics
- `POST /api/topics` - Create a new topic
- `GET /api/topics/:id` - Get topic by ID
- `PUT /api/topics/:id` - Update topic
- `DELETE /api/topics/:id` - Delete topic

### Quiz Endpoints
- `GET /api/quizzes` - Get all quizzes
- `POST /api/quizzes` - Create a new quiz
- `GET /api/quizzes/:id` - Get quiz by ID
- `PUT /api/quizzes/:id` - Update quiz
- `DELETE /api/quizzes/:id` - Delete quiz

### Announcement Endpoints
- `GET /api/announcements` - Get all announcements
- `POST /api/announcements` - Create a new announcement
- `GET /api/announcements/:id` - Get announcement by ID
- `PUT /api/announcements/:id` - Update announcement
- `DELETE /api/announcements/:id` - Delete announcement

## 🧪 Testing

### Frontend Testing
```bash
cd anyware-dashboard
npm run test              # Run tests
npm run test:ui          # Run tests with UI
npm run test:coverage    # Run tests with coverage
```

### Backend Testing
```bash
cd backend
npm test                 # Run tests
```

## 🏗️ Build and Deployment

### Frontend Build
```bash
cd anyware-dashboard
npm run build           # Build for production
npm run preview         # Preview production build
```

### Backend Production
```bash
cd backend
npm start              # Start production server
```

### Production Deployment
The backend is deployed on Vercel and accessible at:
**https://anyware-assignment-czvfu8che-ahmed-alis-projects-588ffe47.vercel.app**

To use the production backend with your local frontend:
1. Update your frontend environment variables:
   ```env
   VITE_API_URL=https://anyware-assignment-czvfu8che-ahmed-alis-projects-588ffe47.vercel.app/api
   ```
2. Restart your frontend development server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Anyware Software** - *Initial work*

## 🙏 Acknowledgments

- Material-UI team for the excellent component library
- React team for the amazing framework
- Express.js team for the robust backend framework
- MongoDB team for the flexible database solution
