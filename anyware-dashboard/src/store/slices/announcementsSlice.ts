import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { announcementService } from '../../pages/AnnouncementsPage/services/announcementService';
import type { 
  Announcement, 
  CreateAnnouncementData, 
  UpdateAnnouncementData 
} from '../../pages/AnnouncementsPage/interfaces/announcement.interface';

// Types
interface AnnouncementsState {
  announcements: Announcement[];
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: AnnouncementsState = {
  announcements: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchAnnouncements = createAsyncThunk(
  'announcements/fetchAnnouncements',
  async (_, { rejectWithValue }) => {
    try {
      const announcements = await announcementService.getAnnouncements();
      return announcements;
    } catch (error) {
      return rejectWithValue('Failed to fetch announcements');
    }
  }
);

export const createAnnouncement = createAsyncThunk(
  'announcements/createAnnouncement',
  async (data: CreateAnnouncementData, { rejectWithValue }) => {
    try {
      const newAnnouncement = await announcementService.createAnnouncement(data);
      return newAnnouncement;
    } catch (error) {
      return rejectWithValue('Failed to create announcement');
    }
  }
);

export const updateAnnouncement = createAsyncThunk(
  'announcements/updateAnnouncement',
  async ({ id, data }: { id: string; data: UpdateAnnouncementData }, { rejectWithValue }) => {
    try {
      const updatedAnnouncement = await announcementService.updateAnnouncement(id, data);
      return updatedAnnouncement;
    } catch (error) {
      return rejectWithValue('Failed to update announcement');
    }
  }
);

export const deleteAnnouncement = createAsyncThunk(
  'announcements/deleteAnnouncement',
  async (id: string, { rejectWithValue }) => {
    try {
      await announcementService.deleteAnnouncement(id);
      return id;
    } catch (error) {
      return rejectWithValue('Failed to delete announcement');
    }
  }
);

// Announcements slice
const announcementsSlice = createSlice({
  name: 'announcements',
  initialState,
  reducers: {
    clearAnnouncementsError: (state) => {
      state.error = null;
    },
    clearAnnouncements: (state) => {
      state.announcements = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch announcements
      .addCase(fetchAnnouncements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnnouncements.fulfilled, (state, action) => {
        state.loading = false;
        state.announcements = action.payload;
      })
      .addCase(fetchAnnouncements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create announcement
      .addCase(createAnnouncement.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createAnnouncement.fulfilled, (state, action) => {
        state.loading = false;
        state.announcements.unshift(action.payload);
      })
      .addCase(createAnnouncement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update announcement
      .addCase(updateAnnouncement.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAnnouncement.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.announcements.findIndex(
          announcement => announcement._id === action.payload._id || announcement.id === action.payload.id
        );
        if (index !== -1) {
          state.announcements[index] = action.payload;
        }
      })
      .addCase(updateAnnouncement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete announcement
      .addCase(deleteAnnouncement.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAnnouncement.fulfilled, (state, action) => {
        state.loading = false;
        state.announcements = state.announcements.filter(
          announcement => announcement._id !== action.payload && announcement.id !== action.payload
        );
      })
      .addCase(deleteAnnouncement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearAnnouncementsError, clearAnnouncements } = announcementsSlice.actions;
export default announcementsSlice.reducer;
