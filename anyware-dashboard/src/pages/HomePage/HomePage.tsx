import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Container,
  CircularProgress,
  Alert
} from '@mui/material';
import { 
  Login as LoginIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { loginUser } from '../../store/slices/authSlice';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated, loading } = useAppSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, loading, navigate]);

  // Don't render anything while checking authentication
  if (loading) {
    return null;
  }

  const handleLogin = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Login with specific credentials
      await dispatch(loginUser()).unwrap();
      
      // The redirect will happen automatically via the useEffect above
      // when isAuthenticated becomes true
    } catch (err: any) {
      console.error('Login error:', err);
      
      // Extract meaningful error message
      let errorMessage = 'Login failed. Please try again.';
      
      if (err?.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err?.message) {
        errorMessage = err.message;
      } else if (err?.code === 'NETWORK_ERROR' || err?.message?.includes('Network Error')) {
        errorMessage = 'Cannot connect to server. Please make sure the backend is running.';
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg,rgb(102, 234, 135) 0%,rgb(31, 181, 68) 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center' }}>
          <Typography 
            variant="h2" 
            sx={{ 
              color: 'white', 
              fontWeight: 'bold', 
              mb: 4,
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
              fontSize: { xs: '2.5rem', sm: '3rem', md: '3.75rem' }
            }}
          >
            Welcome to Anyware Software
          </Typography>
          
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}
          
          <Button
            variant="contained"
            size="large"
            startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : <LoginIcon />}
            onClick={handleLogin}
            disabled={isLoading}
            sx={{
              bgcolor: 'white',
              color: '#667eea',
              py: 2,
              px: 6,
              fontSize: '1.2rem',
              fontWeight: 'bold',
              '&:hover': {
                bgcolor: '#f5f5f5',
                transform: isLoading ? 'none' : 'scale(1.05)',
                transition: 'all 0.3s'
              },
              '&:disabled': {
                bgcolor: '#e0e0e0',
                color: '#9e9e9e'
              },
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
            }}
          >
            {isLoading ? 'Loading...' : 'Login'}
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;

