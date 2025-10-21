import React from 'react';
import { Card, CardContent, Box, Typography } from '@mui/material';
import { Assignment, School, Notifications } from '@mui/icons-material';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactElement;
  color: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => (
  <Card sx={{ height: '100%' }}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color }}>
            {value}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
        </Box>
        <Box sx={{ color, fontSize: '2.5rem' }}>
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

interface ActivityItemProps {
  activity: {
    id: string;
    type: 'quiz' | 'announcement' | 'course';
    title: string;
    time: string;
    description: string;
  };
}

export const ActivityItem: React.FC<ActivityItemProps> = ({ activity }) => (
  <Card sx={{ mb: 2 }}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
        <Box sx={{ 
          color: activity.type === 'quiz' ? '#1976d2' : 
                 activity.type === 'announcement' ? '#ed6c02' : '#2e7d32',
          mt: 0.5 
        }}>
          {activity.type === 'quiz' ? <Assignment /> : 
           activity.type === 'announcement' ? <Notifications /> : <School />}
        </Box>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="div">
            {activity.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {activity.description}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {activity.time}
          </Typography>
        </Box>
      </Box>
    </CardContent>
  </Card>
);




