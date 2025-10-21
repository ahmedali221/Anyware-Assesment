import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Typography,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import AnnouncementForm from './AnnouncementForm';
import type { AnnouncementFormData } from '../interfaces/announcement.interface';

interface AnnouncementModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: AnnouncementFormData) => void;
  defaultValues?: Partial<AnnouncementFormData>;
  isLoading?: boolean;
  isEditMode?: boolean;
  title?: string;
}

const AnnouncementModal: React.FC<AnnouncementModalProps> = ({
  open,
  onClose,
  onSubmit,
  defaultValues,
  isLoading = false,
  isEditMode = false,
  title,
}) => {
  const modalTitle = title || (isEditMode ? 'Edit Announcement' : 'Create New Announcement');

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          minHeight: '400px',
        },
      }}
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h5" component="span" sx={{ fontWeight: 600 }}>
            {modalTitle}
          </Typography>
          <IconButton
            aria-label="close"
            onClick={onClose}
            disabled={isLoading}
            sx={{
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <AnnouncementForm
          defaultValues={defaultValues}
          onSubmit={onSubmit}
          onCancel={onClose}
          isLoading={isLoading}
          isEditMode={isEditMode}
        />
      </DialogContent>
    </Dialog>
  );
};

export default AnnouncementModal;

