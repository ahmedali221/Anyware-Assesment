import React, { useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  Avatar,
  CircularProgress,
  Link as MuiLink
} from '@mui/material';
import { 
  Assignment as AssignmentIcon,
  Person
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchAnnouncements } from '../../store/slices/announcementsSlice';
import { fetchQuizzes } from '../../store/slices/quizzesSlice';
import type { Announcement } from '../AnnouncementsPage/interfaces/announcement.interface';
import type { Quiz } from '../QuizzesPage/interfaces/quiz.interface';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { announcements, loading: announcementsLoading } = useAppSelector((state) => state.announcements);
  const { quizzes, loading: quizzesLoading } = useAppSelector((state) => state.quizzes);

  // Fetch data on component mount
  useEffect(() => {
    dispatch(fetchAnnouncements());
    dispatch(fetchQuizzes());
  }, [dispatch]);
  
  const getUserName = () => {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        return parsedUser.name || 'Student';
      } catch (e) {
        return 'Student';
      }
    }
    return 'Student';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    const time = date.toLocaleString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
    return `${day} ${month} ${year} - ${time}`;
  };

  const getAnnouncementPublisher = (announcement: Announcement) => {
    if (typeof announcement.publisher === 'object' && announcement.publisher) {
      return announcement.publisher.name || 'Unknown';
    }
    return 'Unknown';
  };

  const getAnnouncementRole = () => {
    return 'Instructor';
  };

  const getQuizCourseTitle = (quiz: Quiz) => {
    if (typeof quiz.course === 'object' && quiz.course) {
      return quiz.course.title;
    }
    return 'Course';
  };

  const getQuizTopicsString = (quiz: Quiz) => {
    if (quiz.topics && quiz.topics.length > 0) {
      const topicTitles = quiz.topics
        .map(t => typeof t === 'object' ? t.title : '')
        .filter(Boolean);
      return topicTitles.join(', ') || 'No topics';
    }
    return 'No topics';
  };

  const upcomingQuizzes = quizzes
    .filter((quiz: Quiz) => new Date(quiz.dueDate) > new Date())
    .sort((a: Quiz, b: Quiz) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  const recentAnnouncements = announcements.slice(0, 5);

  return (
    <Box sx={{ minHeight: '100%', pb: 3, maxWidth: '100%', overflowX: 'hidden' }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: 'text.primary' }}>
        Welcome {getUserName()},
      </Typography>

      <Card 
        sx={{ 
          mb: 4, 
          background: 'linear-gradient(135deg,rgb(19, 135, 48) 0%,rgb(31, 181, 68) 100%)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
            EXAMS TIME
          </Typography>
          <Typography variant="body1" sx={{ mb: 2, opacity: 0.9 }}>
            Here we are, Are you ready to fight? Don't worry, we prepared some tips to be ready for your exams.
          </Typography>
          <Typography variant="body2" sx={{ mb: 3, fontStyle: 'italic', opacity: 0.8 }}>
            "Nothing happens until something moves" - Albert Einstein
          </Typography>
          <Button 
            variant="contained" 
            sx={{ 
              bgcolor: '#1AA23B', 
              color: 'white',
              '&:hover': { bgcolor: 'white', color: '#1AA23B' }
            }}
          >
            View exams tips
          </Button>
        </CardContent>
      </Card>

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' }, alignItems: 'flex-start' }}>
        <Box sx={{ flex: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
              Announcements
            </Typography>
            <MuiLink 
              component="button"
              variant="body2" 
              sx={{ color: '#4dd0e1', cursor: 'pointer', textDecoration: 'none' }}
              onClick={() => navigate('/announcements')}
            >
              All
            </MuiLink>
          </Box>

          {announcementsLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : recentAnnouncements.length === 0 ? (
            <Card sx={{ p: 3 }}>
              <Typography variant="body2" color="text.secondary" align="center">
                No announcements yet
              </Typography>
            </Card>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {recentAnnouncements.map((announcement: Announcement) => (
                <Card key={announcement._id || announcement.id} sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Avatar sx={{ bgcolor: '#2e7d32', width: 48, height: 48 }}>
                      <Person />
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          {getAnnouncementPublisher(announcement)}
                        </Typography>
                      </Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                        {getAnnouncementRole()}
                      </Typography>
                      <Typography variant="body2" color="text.primary" sx={{ mb: 1 }}>
                        {announcement.content}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              ))}
            </Box>
          )}
        </Box>

        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
              What's due
            </Typography>
            <MuiLink 
              component="button"
              variant="body2" 
              sx={{ color: '#4dd0e1', cursor: 'pointer', textDecoration: 'none' }}
              onClick={() => navigate('/quizzes')}
            >
              All
            </MuiLink>
          </Box>

          {quizzesLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : upcomingQuizzes.length === 0 ? (
            <Card sx={{ p: 3 }}>
              <Typography variant="body2" color="text.secondary" align="center">
                No upcoming quizzes
              </Typography>
            </Card>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {upcomingQuizzes.map((quiz: Quiz) => (
                <Card key={quiz._id || quiz.id} sx={{ p: 2.5, borderLeft: '4px solid #4dd0e1' }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ 
                      bgcolor: '#e0f7fa', 
                      p: 1.5, 
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <AssignmentIcon sx={{ color: '#00acc1', fontSize: 28 }} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {quiz.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        <strong>Course:</strong> {getQuizCourseTitle(quiz)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                        <strong>Topic:</strong> {getQuizTopicsString(quiz)}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                          <strong>Due:</strong> {formatDate(quiz.dueDate)}
                        </Typography>
                      </Box>
                      <Button 
                        variant="outlined" 
                        size="small" 
                        fullWidth 
                        sx={{ 
                          mt: 2,
                          borderColor: '#4dd0e1',
                          color: '#00acc1',
                          '&:hover': {
                            borderColor: '#26c6da',
                            bgcolor: '#e0f7fa'
                          }
                        }}
                      >
                        Start Quiz
                      </Button>
                    </Box>
                  </Box>
                </Card>
              ))}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardPage;
