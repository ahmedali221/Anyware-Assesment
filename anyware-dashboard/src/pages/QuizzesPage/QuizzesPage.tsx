import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  Menu,
  MenuItem,
  Alert,
  Snackbar,
  CircularProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { QuizCard } from './components/QuizCard';
import QuizModal from './components/QuizModal';
import DeleteConfirmDialog from './components/DeleteConfirmDialog';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  fetchQuizzes,
  createQuiz,
  updateQuiz,
  deleteQuiz,
} from '../../store/slices/quizzesSlice';
import { fetchCourses } from '../../store/slices/coursesSlice';
import { fetchTopics } from '../../store/slices/topicsSlice';
import type { Quiz, QuizFormData } from './interfaces/quiz.interface';

const QuizzesPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    quizzes,
    loading,
    error,
  } = useAppSelector((state) => state.quizzes);
  const { courses, loading: coursesLoading } = useAppSelector((state) => state.courses);
  const { topics, loading: topicsLoading } = useAppSelector((state) => state.topics);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'info';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  // Fetch data on component mount
  useEffect(() => {
    dispatch(fetchQuizzes());
    dispatch(fetchCourses());
    dispatch(fetchTopics());
  }, [dispatch]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, quizId: string) => {
    setAnchorEl(event.currentTarget);
    const quiz = quizzes.find((q: Quiz) => q._id === quizId || q.id === quizId);
    if (quiz) {
      setSelectedQuiz(quiz);
    }
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleCreateClick = () => {
    setIsCreateModalOpen(true);
  };

  const handleEditClick = () => {
    handleMenuClose();
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = () => {
    handleMenuClose();
    setIsDeleteDialogOpen(true);
  };

  const handleCreateSubmit = async (data: QuizFormData) => {
    setIsSubmitting(true);
    
    try {
      await dispatch(createQuiz({
        title: data.title,
        description: data.description,
        course: data.course,
        topics: data.topics,
        dueDate: data.dueDate,
      })).unwrap();
      
      setSnackbar({
        open: true,
        message: 'Quiz created!',
        severity: 'success',
      });
      setIsCreateModalOpen(false);
    } catch (err) {
      setSnackbar({
        open: true,
        message: 'Failed to create quiz',
        severity: 'error',
      });
    }
    
    setIsSubmitting(false);
  };

  const handleEditSubmit = async (data: QuizFormData) => {
    if (!selectedQuiz) return;

    setIsSubmitting(true);
    
    try {
      await dispatch(updateQuiz({
        id: selectedQuiz._id || selectedQuiz.id || '',
        data: {
          title: data.title,
          description: data.description,
          course: data.course,
          topics: data.topics,
          dueDate: data.dueDate,
        },
      })).unwrap();

      setSnackbar({
        open: true,
        message: 'Quiz updated!',
        severity: 'success',
      });
      setIsEditModalOpen(false);
      setSelectedQuiz(null);
    } catch (err) {
      setSnackbar({
        open: true,
        message: 'Failed to update quiz',
        severity: 'error',
      });
    }
    
    setIsSubmitting(false);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedQuiz) return;

    setIsSubmitting(true);
    
    try {
      await dispatch(deleteQuiz(selectedQuiz._id || selectedQuiz.id || '')).unwrap();
      
      setSnackbar({
        open: true,
        message: 'Quiz deleted!',
        severity: 'success',
      });
      setIsDeleteDialogOpen(false);
      setSelectedQuiz(null);
    } catch (err) {
      setSnackbar({
        open: true,
        message: 'Failed to delete quiz',
        severity: 'error',
      });
    }
    
    setIsSubmitting(false);
  };

  const handleRefresh = () => {
    dispatch(fetchQuizzes());
    setSnackbar({
      open: true,
      message: 'Refreshing...',
      severity: 'info',
    });
  };

  const handleSnackbarClose = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const getDefaultFormValues = (): Partial<QuizFormData> | undefined => {
    if (!selectedQuiz) return undefined;

    let courseId = '';
    if (selectedQuiz.course) {
      courseId = typeof selectedQuiz.course === 'string'
        ? selectedQuiz.course
        : selectedQuiz.course._id || '';
    }

    const topicIds = (selectedQuiz.topics || [])
      .filter(t => t != null)
      .map((t) => typeof t === 'string' ? t : t._id || '')
      .filter(id => id !== '');

    return {
      title: selectedQuiz.title,
      description: selectedQuiz.description || '',
      course: courseId,
      topics: topicIds,
      dueDate: selectedQuiz.dueDate.split('T')[0],
    };
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          Quizzes
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={handleRefresh}
            disabled={loading}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateClick}
          >
            Create Quiz
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {(loading || coursesLoading || topicsLoading) && quizzes.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {quizzes.length === 0 ? (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 300,
                textAlign: 'center',
              }}
            >
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No quizzes yet
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Create your first quiz to get started
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleCreateClick}
              >
                Create Quiz
              </Button>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {quizzes.map((quiz: Quiz) => (
                <Grid
                  item
                  xs={12}
                  md={6}
                  lg={4}
                  key={quiz._id || quiz.id}
                >
                  <QuizCard
                    quiz={quiz}
                    onMenuClick={handleMenuOpen}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </>
      )}

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={handleEditClick}>Edit</MenuItem>
        <MenuItem onClick={handleDeleteClick} sx={{ color: 'error.main' }}>
          Delete
        </MenuItem>
      </Menu>

      <QuizModal
        open={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateSubmit}
        isLoading={isSubmitting}
        isEditMode={false}
        courses={courses}
        topics={topics}
      />

      <QuizModal
        open={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedQuiz(null);
        }}
        onSubmit={handleEditSubmit}
        defaultValues={getDefaultFormValues()}
        isLoading={isSubmitting}
        isEditMode={true}
        courses={courses}
        topics={topics}
      />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setSelectedQuiz(null);
        }}
        onConfirm={handleDeleteConfirm}
        isLoading={isSubmitting}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default QuizzesPage;
