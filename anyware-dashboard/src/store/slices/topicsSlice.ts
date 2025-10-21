import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { topicService, type Topic } from '../../services/topicService';

// Types
interface TopicsState {
  topics: Topic[];
  loading: boolean;
  error: string | null;
  currentCourseId: string | null;
}

// Initial state
const initialState: TopicsState = {
  topics: [],
  loading: false,
  error: null,
  currentCourseId: null,
};

// Async thunks
export const fetchTopics = createAsyncThunk(
  'topics/fetchTopics',
  async (courseId: string | undefined, { rejectWithValue }) => {
    try {
      const topics = await topicService.getTopics(courseId);
      return { topics, courseId: courseId || null };
    } catch (error) {
      return rejectWithValue('Failed to fetch topics');
    }
  }
);

// Topics slice
const topicsSlice = createSlice({
  name: 'topics',
  initialState,
  reducers: {
    clearTopicsError: (state) => {
      state.error = null;
    },
    clearTopics: (state) => {
      state.topics = [];
      state.error = null;
      state.currentCourseId = null;
    },
    setCurrentCourseId: (state, action) => {
      state.currentCourseId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch topics
      .addCase(fetchTopics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTopics.fulfilled, (state, action) => {
        state.loading = false;
        state.topics = action.payload.topics;
        state.currentCourseId = action.payload.courseId;
      })
      .addCase(fetchTopics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearTopicsError, clearTopics, setCurrentCourseId } = topicsSlice.actions;
export default topicsSlice.reducer;
