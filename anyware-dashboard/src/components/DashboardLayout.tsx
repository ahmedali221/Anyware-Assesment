import React from 'react';
import { Box } from '@mui/material';
import Header from './Header';
import Sidebar from './Sidebar';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <Box sx={{ display: 'flex', height: '100vh', width: '100%', margin: 0, padding: 0, overflow: 'hidden' }}>
      <Box
        sx={{
          flex: '1',
          backgroundColor: '#2e7d32',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        <Sidebar />
      </Box>

      <Box
        component="main"
        sx={{
          flex: 5,
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          backgroundColor: '#f5f5f5',
          overflow: 'hidden',
        }}
      >
        <Header />

        <Box
          sx={{
            flexGrow: 1,
            p: 3,
            overflow: 'auto',
            overflowX: 'hidden',
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
