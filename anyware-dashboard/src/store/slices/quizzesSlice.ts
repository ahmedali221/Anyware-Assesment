import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { quizService } from '../../pages/QuizzesPage/services/quizService';
import type { 
  Quiz, 
  CreateQuizData, 
  UpdateQuizData 
} from '../../pages/QuizzesPage/interfaces/quiz.interface';

// Types
interface QuizzesState {
  quizzes: Quiz[];
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: QuizzesState = {
  quizzes: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchQuizzes = createAsyncThunk(
  'quizzes/fetchQuizzes',
  async (_, { rejectWithValue }) => {
    try {
      const quizzes = await quizService.getQuizzes();
      return quizzes;
    } catch (error) {
      return rejectWithValue('Failed to fetch quizzes');
    }
  }
);

export const createQuiz = createAsyncThunk(
  'quizzes/createQuiz',
  async (data: CreateQuizData, { rejectWithValue }) => {
    try {
      const newQuiz = await quizService.createQuiz(data);
      return newQuiz;
    } catch (error) {
      return rejectWithValue('Failed to create quiz');
    }
  }
);

export const updateQuiz = createAsyncThunk(
  'quizzes/updateQuiz',
  async ({ id, data }: { id: string; data: UpdateQuizData }, { rejectWithValue }) => {
    try {
      const updatedQuiz = await quizService.updateQuiz(id, data);
      return updatedQuiz;
    } catch (error) {
      return rejectWithValue('Failed to update quiz');
    }
  }
);

export const deleteQuiz = createAsyncThunk(
  'quizzes/deleteQuiz',
  async (id: string, { rejectWithValue }) => {
    try {
      await quizService.deleteQuiz(id);
      return id;
    } catch (error) {
      return rejectWithValue('Failed to delete quiz');
    }
  }
);

// Quizzes slice
const quizzesSlice = createSlice({
  name: 'quizzes',
  initialState,
  reducers: {
    clearQuizzesError: (state) => {
      state.error = null;
    },
    clearQuizzes: (state) => {
      state.quizzes = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch quizzes
      .addCase(fetchQuizzes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuizzes.fulfilled, (state, action) => {
        state.loading = false;
        state.quizzes = action.payload;
      })
      .addCase(fetchQuizzes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create quiz
      .addCase(createQuiz.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createQuiz.fulfilled, (state, action) => {
        state.loading = false;
        state.quizzes.unshift(action.payload);
      })
      .addCase(createQuiz.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update quiz
      .addCase(updateQuiz.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateQuiz.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.quizzes.findIndex(
          quiz => quiz._id === action.payload._id || quiz.id === action.payload.id
        );
        if (index !== -1) {
          state.quizzes[index] = action.payload;
        }
      })
      .addCase(updateQuiz.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete quiz
      .addCase(deleteQuiz.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteQuiz.fulfilled, (state, action) => {
        state.loading = false;
        state.quizzes = state.quizzes.filter(
          quiz => quiz._id !== action.payload && quiz.id !== action.payload
        );
      })
      .addCase(deleteQuiz.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearQuizzesError, clearQuizzes } = quizzesSlice.actions;
export default quizzesSlice.reducer;
