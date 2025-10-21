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
import QuizForm from './QuizForm';
import type { QuizFormData, Course, Topic } from '../interfaces/quiz.interface';

interface QuizModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QuizFormData) => void;
  defaultValues?: Partial<QuizFormData>;
  isLoading?: boolean;
  isEditMode?: boolean;
  title?: string;
  courses?: Course[];
  topics?: Topic[];
}

const QuizModal: React.FC<QuizModalProps> = ({
  open,
  onClose,
  onSubmit,
  defaultValues,
  isLoading = false,
  isEditMode = false,
  title,
  courses = [],
  topics = [],
}) => {
  const modalTitle = title || (isEditMode ? 'Edit Quiz' : 'Create New Quiz');

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          minHeight: '500px',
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
        <QuizForm
          defaultValues={defaultValues}
          onSubmit={onSubmit}
          onCancel={onClose}
          isLoading={isLoading}
          isEditMode={isEditMode}
          courses={courses}
          topics={topics}
        />
      </DialogContent>
    </Dialog>
  );
};

export default QuizModal;

