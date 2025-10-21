import React from 'react';
import { Box, Typography, Link, Container, Grid } from '@mui/material';
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#2e7d32',
        color: 'white',
        py: 3,
        mt: 'auto',
        borderTop: '4px solid #1b5e20',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Anyware Dashboard
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
              Your comprehensive learning management system for tracking courses,
              quizzes, announcements, and more.
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link
                href="/dashboard"
                color="inherit"
                underline="hover"
                sx={{ color: 'rgba(255,255,255,0.8)' }}
              >
                Dashboard
              </Link>
              <Link
                href="/announcements"
                color="inherit"
                underline="hover"
                sx={{ color: 'rgba(255,255,255,0.8)' }}
              >
                Announcements
              </Link>
              <Link
                href="/quizzes"
                color="inherit"
                underline="hover"
                sx={{ color: 'rgba(255,255,255,0.8)' }}
              >
                Quizzes
              </Link>
              <Link
                href="/courses"
                color="inherit"
                underline="hover"
                sx={{ color: 'rgba(255,255,255,0.8)' }}
              >
                Courses
              </Link>
            </Box>
          </Grid>

          <Grid item xs={12} sm={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Contact Us
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EmailIcon sx={{ fontSize: 18 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  support@anyware.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PhoneIcon sx={{ fontSize: 18 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  +1 (555) 123-4567
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationIcon sx={{ fontSize: 18 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  123 Education St, City
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Box
          sx={{
            mt: 3,
            pt: 2,
            borderTop: '1px solid rgba(255,255,255,0.1)',
            textAlign: 'center',
          }}
        >
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
            © {currentYear} Anyware Dashboard. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;





