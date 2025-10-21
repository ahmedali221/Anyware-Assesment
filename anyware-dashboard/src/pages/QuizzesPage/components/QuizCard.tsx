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
} from '@mui/material';
import {
  MoreVert as MoreVertIcon,
  School as SchoolIcon,
  CalendarToday as CalendarIcon,
  Topic as TopicIcon,
} from '@mui/icons-material';
import type { Quiz } from '../interfaces/quiz.interface';

interface QuizCardProps {
  quiz: Quiz;
  onMenuClick: (event: React.MouseEvent<HTMLElement>, quizId: string) => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({ quiz, onMenuClick }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getCourseName = () => {
    if (!quiz.course) {
      return 'No Course';
    }
    if (typeof quiz.course === 'string') {
      return 'Course ID: ' + quiz.course.slice(0, 8);
    }
    return quiz.course.title || 'Unknown Course';
  };

  const getTopicCount = () => {
    return quiz.topics?.length || 0;
  };

  const getTopicNames = () => {
    if (!quiz.topics || quiz.topics.length === 0) {
      return [];
    }
    return quiz.topics
      .filter(t => t != null)
      .map(t => typeof t === 'string' ? null : t.title)
      .filter(title => title != null);
  };

  const getInitials = () => {
    const name = quiz.title;
    const words = name.split(' ');
    if (words.length >= 2) {
      return words[0][0] + words[1][0];
    }
    return name.slice(0, 2);
  };

  const quizId = quiz._id || quiz.id || '';
  const isOverdue = new Date(quiz.dueDate) < new Date();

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
            {getInitials().toUpperCase()}
          </Avatar>
        }
        action={
          <IconButton
            aria-label="more"
            onClick={(e) => onMenuClick(e, quizId)}
          >
            <MoreVertIcon />
          </IconButton>
        }
        title={
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {quiz.title}
          </Typography>
        }
        subheader={formatDate(quiz.createdAt || quiz.dueDate)}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        {quiz.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {quiz.description}
          </Typography>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <SchoolIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              {getCourseName()}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
            <TopicIcon fontSize="small" color="action" sx={{ mt: 0.3 }} />
            <Box>
              <Typography variant="body2" color="text.secondary">
                {getTopicCount()} topic{getTopicCount() !== 1 ? 's' : ''}
              </Typography>
              {getTopicNames().length > 0 && (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 0.5 }}>
                  {getTopicNames().slice(0, 3).map((name, index) => (
                    <Chip
                      key={index}
                      label={name}
                      size="small"
                      variant="outlined"
                      sx={{ height: 20, fontSize: '0.7rem' }}
                    />
                  ))}
                  {getTopicNames().length > 3 && (
                    <Chip
                      label={`+${getTopicNames().length - 3}`}
                      size="small"
                      variant="outlined"
                      sx={{ height: 20, fontSize: '0.7rem' }}
                    />
                  )}
                </Box>
              )}
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarIcon fontSize="small" color="action" />
            <Typography 
              variant="body2" 
              color={isOverdue ? 'error.main' : 'text.secondary'}
              sx={{ fontWeight: isOverdue ? 600 : 400 }}
            >
              Due: {formatDate(quiz.dueDate)}
              {isOverdue && ' (Overdue)'}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default QuizCard;
