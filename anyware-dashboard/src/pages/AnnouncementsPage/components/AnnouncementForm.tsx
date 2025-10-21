import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  CircularProgress
} from '@mui/material';
import type { AnnouncementFormData } from '../interfaces/announcement.interface';

interface AnnouncementFormProps {
  defaultValues?: Partial<AnnouncementFormData>;
  onSubmit: (data: AnnouncementFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
  isEditMode?: boolean;
}

const AnnouncementForm: React.FC<AnnouncementFormProps> = ({
  defaultValues,
  onSubmit,
  onCancel,
  isLoading = false,
  isEditMode = false,
}) => {
  const { control, handleSubmit, formState: { errors } } = useForm<AnnouncementFormData>({
    defaultValues: {
      title: defaultValues?.title || '',
      content: defaultValues?.content || '',
      targetAudience: defaultValues?.targetAudience || 'all',
    },
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
      <Controller
        name="title"
        control={control}
        rules={{
          required: 'Title is required',
          minLength: { value: 3, message: 'Title must be at least 3 characters' },
          maxLength: { value: 100, message: 'Title must not exceed 100 characters' },
        }}
        render={({ field }) => (
          <TextField
            {...field}
            label="Announcement Title"
            fullWidth
            error={!!errors.title}
            helperText={errors.title?.message}
            placeholder="Enter announcement title..."
            sx={{ mb: 3 }}
            disabled={isLoading}
          />
        )}
      />

      <Controller
        name="content"
        control={control}
        rules={{
          required: 'Content is required',
          minLength: { value: 10, message: 'Content must be at least 10 characters' },
          maxLength: { value: 2000, message: 'Content must not exceed 2000 characters' },
        }}
        render={({ field }) => (
          <TextField
            {...field}
            label="Announcement Content"
            multiline
            rows={6}
            fullWidth
            error={!!errors.content}
            helperText={errors.content?.message}
            placeholder="Enter your announcement content here..."
            sx={{ mb: 3 }}
            disabled={isLoading}
          />
        )}
      />

      <Controller
        name="targetAudience"
        control={control}
        rules={{ required: 'Target audience is required' }}
        render={({ field }) => (
          <FormControl fullWidth error={!!errors.targetAudience} sx={{ mb: 3 }}>
            <InputLabel id="target-audience-label">Target Audience</InputLabel>
            <Select
              {...field}
              labelId="target-audience-label"
              label="Target Audience"
              disabled={isLoading}
            >
              <MenuItem value="all">All Users</MenuItem>
              <MenuItem value="teachers">Teachers Only</MenuItem>
              <MenuItem value="students">Students Only</MenuItem>
            </Select>
            {errors.targetAudience && (
              <FormHelperText>{errors.targetAudience.message}</FormHelperText>
            )}
          </FormControl>
        )}
      />

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button
          onClick={onCancel}
          variant="outlined"
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={isLoading}
          startIcon={isLoading && <CircularProgress size={16} />}
        >
          {isLoading ? 'Saving...' : isEditMode ? 'Update Announcement' : 'Create Announcement'}
        </Button>
      </Box>
    </Box>
  );
};

export default AnnouncementForm;

