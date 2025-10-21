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
  CircularProgress,
  Chip,
  OutlinedInput,
} from '@mui/material';
import type { QuizFormData, Course, Topic } from '../interfaces/quiz.interface';

interface QuizFormProps {
  defaultValues?: Partial<QuizFormData>;
  onSubmit: (data: QuizFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
  isEditMode?: boolean;
  courses?: Course[];
  topics?: Topic[];
}

const QuizForm: React.FC<QuizFormProps> = ({
  defaultValues,
  onSubmit,
  onCancel,
  isLoading = false,
  isEditMode = false,
  courses = [],
  topics = [],
}) => {
  const { control, handleSubmit, formState: { errors } } = useForm<QuizFormData>({
    defaultValues: {
      title: defaultValues?.title || '',
      description: defaultValues?.description || '',
      course: defaultValues?.course || '',
      topics: defaultValues?.topics || [],
      dueDate: defaultValues?.dueDate || '',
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
            label="Quiz Title"
            fullWidth
            error={!!errors.title}
            helperText={errors.title?.message}
            placeholder="Enter quiz title"
            sx={{ mb: 3 }}
            disabled={isLoading}
          />
        )}
      />

      <Controller
        name="description"
        control={control}
        rules={{
          maxLength: { value: 500, message: 'Description must not exceed 500 characters' },
        }}
        render={({ field }) => (
          <TextField
            {...field}
            label="Description"
            multiline
            rows={3}
            fullWidth
            error={!!errors.description}
            helperText={errors.description?.message}
            placeholder="Enter quiz description (optional)"
            sx={{ mb: 3 }}
            disabled={isLoading}
          />
        )}
      />

      <Controller
        name="course"
        control={control}
        rules={{ required: 'Course is required' }}
        render={({ field }) => (
          <FormControl fullWidth error={!!errors.course} sx={{ mb: 3 }}>
            <InputLabel id="course-label">Course</InputLabel>
            <Select
              {...field}
              labelId="course-label"
              label="Course"
              disabled={isLoading || courses.length === 0}
            >
              {courses.length === 0 ? (
                <MenuItem value="">No courses available</MenuItem>
              ) : (
                courses.map((course) => (
                  <MenuItem key={course._id} value={course._id}>
                    {course.title}
                  </MenuItem>
                ))
              )}
            </Select>
            {errors.course && (
              <FormHelperText>{errors.course.message}</FormHelperText>
            )}
          </FormControl>
        )}
      />

      <Controller
        name="topics"
        control={control}
        rules={{ required: 'At least one topic is required' }}
        render={({ field }) => (
          <FormControl fullWidth error={!!errors.topics} sx={{ mb: 3 }}>
            <InputLabel id="topics-label">Topics</InputLabel>
            <Select
              {...field}
              labelId="topics-label"
              label="Topics"
              multiple
              disabled={isLoading || topics.length === 0}
              input={<OutlinedInput label="Topics" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {(selected as string[]).map((value) => {
                    const topic = topics.find((t) => t._id === value);
                    return (
                      <Chip key={value} label={topic?.title || value} size="small" />
                    );
                  })}
                </Box>
              )}
            >
              {topics.length === 0 ? (
                <MenuItem value="">No topics available</MenuItem>
              ) : (
                topics.map((topic) => (
                  <MenuItem key={topic._id} value={topic._id}>
                    {topic.title}
                  </MenuItem>
                ))
              )}
            </Select>
            {errors.topics && (
              <FormHelperText>{errors.topics.message}</FormHelperText>
            )}
          </FormControl>
        )}
      />

      <Controller
        name="dueDate"
        control={control}
        rules={{ required: 'Due date is required' }}
        render={({ field }) => (
          <TextField
            {...field}
            label="Due Date"
            type="date"
            fullWidth
            error={!!errors.dueDate}
            helperText={errors.dueDate?.message}
            sx={{ mb: 3 }}
            disabled={isLoading}
            InputLabelProps={{
              shrink: true,
            }}
          />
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
          {isLoading ? 'Saving...' : isEditMode ? 'Update Quiz' : 'Create Quiz'}
        </Button>
      </Box>
    </Box>
  );
};

export default QuizForm;

