import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  deleteFileApi,
  fetchFilesApi,
  retryFileApi,
  uploadStudyFileApi,
} from "../../api/files.api";
import { extractApiError } from "../../api/client";

export const loadLibraryFiles = createAsyncThunk(
  "library/loadFiles",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchFilesApi();
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Could not load your study library."));
    }
  }
);

export const uploadStudyMaterial = createAsyncThunk(
  "library/upload",
  async ({ file, onProgress }, { rejectWithValue }) => {
    try {
      return await uploadStudyFileApi(file, onProgress);
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Upload failed."));
    }
  }
);

export const retryStudyFile = createAsyncThunk(
  "library/retry",
  async (fileId, { rejectWithValue }) => {
    try {
      return await retryFileApi(fileId);
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Could not retry processing."));
    }
  }
);

export const removeStudyFile = createAsyncThunk(
  "library/remove",
  async (fileId, { rejectWithValue }) => {
    try {
      await deleteFileApi(fileId);
      return fileId;
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Could not delete file."));
    }
  }
);

const librarySlice = createSlice({
  name: "library",
  initialState: {
    files: [],
    loading: false,
    uploading: false,
    error: null,
  },
  reducers: {
    resetLibrary(state) {
      state.files = [];
      state.loading = false;
      state.uploading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadLibraryFiles.pending, (state) => {
        if (state.files.length === 0) state.loading = true;
        state.error = null;
      })
      .addCase(loadLibraryFiles.fulfilled, (state, action) => {
        state.loading = false;
        state.files = action.payload;
      })
      .addCase(loadLibraryFiles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(uploadStudyMaterial.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(uploadStudyMaterial.fulfilled, (state, action) => {
        state.uploading = false;
        state.files = [action.payload, ...state.files];
      })
      .addCase(uploadStudyMaterial.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload;
      })
      .addCase(retryStudyFile.fulfilled, (state, action) => {
        const idx = state.files.findIndex((f) => f._id === action.payload._id);
        if (idx !== -1) state.files[idx] = { ...state.files[idx], ...action.payload };
      })
      .addCase(removeStudyFile.fulfilled, (state, action) => {
        state.files = state.files.filter((f) => f._id !== action.payload);
      });
  },
});

export const { resetLibrary } = librarySlice.actions;
export default librarySlice.reducer;
