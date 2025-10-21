import React, { useState } from 'react';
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
import { AnnouncementCard } from './components/AnnouncementCard';
import AnnouncementModal from './components/AnnouncementModal';
import DeleteConfirmDialog from './components/DeleteConfirmDialog';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  fetchAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from '../../store/slices/announcementsSlice';
import type { Announcement, AnnouncementFormData } from './interfaces/announcement.interface';

const AnnouncementsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const {
    announcements,
    loading,
    error,
  } = useAppSelector((state) => state.announcements);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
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


  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, announcementId: string) => {
    setAnchorEl(event.currentTarget);
    const announcement = announcements.find(
      (a: Announcement) => a._id === announcementId || a.id === announcementId
    );
    if (announcement) {
      setSelectedAnnouncement(announcement);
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

  const handleCreateSubmit = async (data: AnnouncementFormData) => {
    setIsSubmitting(true);
    
    try {
      await dispatch(createAnnouncement({
        title: data.title,
        content: data.content,
        targetAudience: data.targetAudience,
        publisher: user?._id || '',
      })).unwrap();
      
      setSnackbar({
        open: true,
        message: 'Announcement created!',
        severity: 'success',
      });
      setIsCreateModalOpen(false);
    } catch (err) {
      setSnackbar({
        open: true,
        message: 'Failed to create announcement',
        severity: 'error',
      });
    }
    
    setIsSubmitting(false);
  };

  const handleEditSubmit = async (data: AnnouncementFormData) => {
    if (!selectedAnnouncement) return;

    setIsSubmitting(true);
    
    try {
      await dispatch(updateAnnouncement({
        id: selectedAnnouncement._id || selectedAnnouncement.id || '',
        data: {
          title: data.title,
          content: data.content,
          targetAudience: data.targetAudience,
        },
      })).unwrap();

      setSnackbar({
        open: true,
        message: 'Announcement updated!',
        severity: 'success',
      });
      setIsEditModalOpen(false);
      setSelectedAnnouncement(null);
    } catch (err) {
      setSnackbar({
        open: true,
        message: 'Failed to update announcement',
        severity: 'error',
      });
    }
    
    setIsSubmitting(false);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedAnnouncement) return;

    setIsSubmitting(true);
    
    try {
      await dispatch(deleteAnnouncement(selectedAnnouncement._id || selectedAnnouncement.id || '')).unwrap();
      
      setSnackbar({
        open: true,
        message: 'Announcement deleted!',
        severity: 'success',
      });
      setIsDeleteDialogOpen(false);
      setSelectedAnnouncement(null);
    } catch (err) {
      setSnackbar({
        open: true,
        message: 'Failed to delete announcement',
        severity: 'error',
      });
    }
    
    setIsSubmitting(false);
  };

  const handleRefresh = () => {
    dispatch(fetchAnnouncements());
    setSnackbar({
      open: true,
      message: 'Refreshing...',
      severity: 'info',
    });
  };

  const handleSnackbarClose = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          Announcements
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
            sx={{ backgroundColor: '#2e7d32' }}
          >
            Create Announcement
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loading && announcements.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {announcements.length === 0 ? (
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
                No announcements yet
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Create your first announcement to get started
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleCreateClick}
              >
                Create Announcement
              </Button>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {announcements.map((announcement: Announcement) => (
                <Grid
                  item
                  xs={12}
                  md={6}
                  lg={4}
                  key={announcement._id || announcement.id}
                >
                  <AnnouncementCard
                    announcement={announcement}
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

      <AnnouncementModal
        open={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateSubmit}
        isLoading={isSubmitting}
        isEditMode={false}
      />

      <AnnouncementModal
        open={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedAnnouncement(null);
        }}
        onSubmit={handleEditSubmit}
        defaultValues={
          selectedAnnouncement
            ? {
                title: selectedAnnouncement.title,
                content: selectedAnnouncement.content,
                targetAudience: selectedAnnouncement.targetAudience,
              }
            : undefined
        }
        isLoading={isSubmitting}
        isEditMode={true}
      />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setSelectedAnnouncement(null);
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

export default AnnouncementsPage;
