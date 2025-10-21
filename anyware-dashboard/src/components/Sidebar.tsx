import React from 'react';
import { Box, Typography, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { NavLink } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import AnnouncementIcon from '@mui/icons-material/Announcement';
import QuizOutlinedIcon from '@mui/icons-material/QuizOutlined';

interface SidebarItem {
  icon: React.ReactElement;
  text: string;
  path: string;
}

const sidebarItems: SidebarItem[] = [
  {
    icon: <HomeIcon />,
    text: 'Dashboard',
    path: '/dashboard'
  },
  {
    icon: <AnnouncementIcon />,
    text: 'Announcements',
    path: '/announcements'
  },
  {
    icon: <QuizOutlinedIcon />,
    text: 'Quizzes',
    path: '/quizzes'
  },

];

const Sidebar: React.FC = () => {
  return (
    <Box sx={{ 
      width: '100%', 
      height: '100vh', 
      backgroundColor: '#2e7d32', 
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      <Box sx={{ 
        p: 2.5, 
        textAlign: 'center', 
        borderBottom: '1px solid rgba(255,255,255,0.12)'
      }}>
        <Typography 
          variant="h6" 
          sx={{ 
            color: 'white', 
            fontWeight: 700,
            fontSize: '1.15rem',
            letterSpacing: '0.5px'
          }}
        >
          Anyware Dashboard
        </Typography>
      </Box>

      <Box sx={{ flexGrow: 1, pt: 2, overflow: 'hidden' }}>
        <List sx={{ px: 1.5 }}>
          {sidebarItems.map((item, index) => (
            <ListItem 
              key={index} 
              component={NavLink}
              to={item.path}
              sx={{ 
                py: 1.5,
                px: 2,
                mb: 0.5,
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                textDecoration: 'none',
                color: 'rgba(255, 255, 255, 0.85)',
                '&:hover': { 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  color: '#2e7d32',
                  transform: 'translateX(5px)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                },
                '&.active': {
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  color: 'white',
                  fontWeight: 600,
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  '& .MuiListItemIcon-root': {
                    color: 'white'
                  }
                }
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                sx={{ 
                  '& .MuiListItemText-primary': {
                    fontSize: '0.95rem',
                    fontWeight: 'inherit'
                  }
                }}
              />
            </ListItem>
          ))}
        </List>
      </Box>

      <Box sx={{ 
        p: 2, 
        borderTop: '1px solid rgba(255,255,255,0.12)',
        textAlign: 'center'
      }}>
        <Typography 
          variant="caption" 
          sx={{ 
            color: 'rgba(255,255,255,0.6)',
            fontSize: '0.75rem'
          }}
        >
          Version 1.0.0
        </Typography>
      </Box>
    </Box>
  );
};

export default Sidebar;
