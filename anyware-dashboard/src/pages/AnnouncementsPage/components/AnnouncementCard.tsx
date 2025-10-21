import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Box,
  Typography,
  Chip,
  IconButton,
  Avatar,
  Divider,
} from '@mui/material';
import {
  MoreVert as MoreVertIcon,
  Schedule as ScheduleIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import type { Announcement } from '../interfaces/announcement.interface';

interface AnnouncementCardProps {
  announcement: Announcement;
  onMenuClick: (event: React.MouseEvent<HTMLElement>, announcementId: string) => void;
}

export const AnnouncementCard: React.FC<AnnouncementCardProps> = ({
  announcement,
  onMenuClick,
}) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getAuthorName = () => {
    if (typeof announcement.publisher === 'string') {
      return 'Unknown';
    }
    return announcement.publisher?.name || 'Unknown';
  };

  const getAuthorInitials = () => {
    const name = getAuthorName();
    const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase();
    return initials.slice(0, 2);
  };

  const getTargetAudienceLabel = (targetAudience: string) => {
    const labels: Record<string, string> = {
      all: 'All Users',
      teachers: 'Teachers',
      students: 'Students',
    };
    return labels[targetAudience] || targetAudience;
  };

  const announcementId = announcement._id || announcement.id || '';

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            {getAuthorInitials()}
          </Avatar>
        }
        action={
          <IconButton
            aria-label="more"
            onClick={(e) => onMenuClick(e, announcementId)}
          >
            <MoreVertIcon />
          </IconButton>
        }
        title={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PersonIcon fontSize="small" color="action" />
            <Typography variant="subtitle2">{getAuthorName()}</Typography>
          </Box>
        }
        subheader={formatDate(announcement.createdAt)}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h3" sx={{ mb: 1, fontWeight: 600 }}>
          {announcement.title}
        </Typography>

        <Box sx={{ mb: 2 }}>
          <Chip
            label={getTargetAudienceLabel(announcement.targetAudience)}
            color="primary"
            size="small"
            variant="outlined"
          />
        </Box>

        <Typography variant="body1" color="text.primary" sx={{ mb: 2, whiteSpace: 'pre-wrap' }}>
          {announcement.content}
        </Typography>

        <Divider sx={{ my: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
          <ScheduleIcon fontSize="small" color="action" />
          <Typography variant="caption" color="text.secondary">
            Last updated: {formatDate(announcement.updatedAt)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default AnnouncementCard;
