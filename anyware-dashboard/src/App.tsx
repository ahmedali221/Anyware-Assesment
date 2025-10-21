import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { initializeAuth } from './store/slices/authSlice';
import DashboardLayout from './components/DashboardLayout';
import HomePage from './pages/HomePage/HomePage';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import QuizzesPage from './pages/QuizzesPage/QuizzesPage';
import AnnouncementsPage from './pages/AnnouncementsPage/AnnouncementsPage';
import requireAuth from './hoc/requireAuth';
import './App.css';

// Create Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#2e7d32',
    },
    secondary: {
      main: '#1976d2',
    },
  },
});

// Protect dashboard routes with authentication HOC
const ProtectedDashboardPage = requireAuth(DashboardPage);
const ProtectedQuizzesPage = requireAuth(QuizzesPage);
const ProtectedAnnouncementsPage = requireAuth(AnnouncementsPage);

// Protected layout wrapper
const ProtectedDashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <DashboardLayout>{children}</DashboardLayout>;
};

// App content with loading state
const AppContent: React.FC = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);

  if (loading) {
    return null; // Don't render anything while checking authentication
  }

  return (
    <Router>
      <Routes>
        {/* Public Route - Home/Login Page */}
        <Route path="/" element={<HomePage />} />

            {/* Protected Routes - Wrapped in DashboardLayout */}
            <Route
              path="/dashboard"
              element={
                <ProtectedDashboardLayout>
                  <ProtectedDashboardPage />
                </ProtectedDashboardLayout>
              }
            />
            <Route
              path="/quizzes"
              element={
                <ProtectedDashboardLayout>
                  <ProtectedQuizzesPage />
                </ProtectedDashboardLayout>
              }
            />
            <Route
              path="/announcements"
              element={
                <ProtectedDashboardLayout>
                  <ProtectedAnnouncementsPage />
                </ProtectedDashboardLayout>
              }
            />
            <Route
              path="/courses"
              element={
                <ProtectedDashboardLayout>
                  <div>Courses Page - Coming Soon</div>
                </ProtectedDashboardLayout>
              }
            />
          </Routes>
    </Router>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
