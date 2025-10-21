import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { courseService, type Course } from '../../services/courseService';

// Types
interface CoursesState {
  courses: Course[];
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: CoursesState = {
  courses: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchCourses = createAsyncThunk(
  'courses/fetchCourses',
  async (_, { rejectWithValue }) => {
    try {
      const courses = await courseService.getCourses();
      return courses;
    } catch (error) {
      return rejectWithValue('Failed to fetch courses');
    }
  }
);

export const fetchCourseById = createAsyncThunk(
  'courses/fetchCourseById',
  async (id: string, { rejectWithValue }) => {
    try {
      const course = await courseService.getCourseById(id);
      return course;
    } catch (error) {
      return rejectWithValue('Failed to fetch course');
    }
  }
);

// Courses slice
const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    clearCoursesError: (state) => {
      state.error = null;
    },
    clearCourses: (state) => {
      state.courses = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch courses
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch course by ID
      .addCase(fetchCourseById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourseById.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          const existingIndex = state.courses.findIndex((course: Course) => course._id === action.payload!._id);
          if (existingIndex >= 0) {
            state.courses[existingIndex] = action.payload;
          } else {
            state.courses.push(action.payload);
          }
        }
      })
      .addCase(fetchCourseById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCoursesError, clearCourses } = coursesSlice.actions;
export default coursesSlice.reducer;
