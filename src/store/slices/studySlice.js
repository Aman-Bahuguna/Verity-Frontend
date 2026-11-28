import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchFileDetailsApi } from "../../api/files.api";
import {
  fetchTopicCardsApi,
  startStudyApi,
  toggleCardLearnedApi,
} from "../../api/study.api";
import { extractApiError } from "../../api/client";

export const loadStudyFileDetails = createAsyncThunk(
  "study/loadFileDetails",
  async (fileId, { rejectWithValue }) => {
    try {
      return await fetchFileDetailsApi(fileId);
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Unable to open this study material."));
    }
  }
);

export const beginStudySession = createAsyncThunk(
  "study/beginSession",
  async ({ fileId, mode, topicId }, { rejectWithValue }) => {
    try {
      return await startStudyApi(fileId, { mode, topicId });
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Could not prepare study cards."));
    }
  }
);

export const selectTopicCards = createAsyncThunk(
  "study/selectTopic",
  async (topicId, { rejectWithValue }) => {
    try {
      return await fetchTopicCardsApi(topicId);
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Could not load topic cards."));
    }
  }
);

export const updateCardLearnedState = createAsyncThunk(
  "study/toggleLearned",
  async ({ cardId, learned }, { rejectWithValue }) => {
    try {
      return await toggleCardLearnedApi(cardId, learned);
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Could not save progress."));
    }
  }
);

const studySlice = createSlice({
  name: "study",
  initialState: {
    file: null,
    topics: [],
    activeTopic: null,
    cards: [],
    loadingFile: false,
    loadingCards: false,
    error: null,
  },
  reducers: {
    clearStudyWorkspace(state) {
      state.file = null;
      state.topics = [];
      state.activeTopic = null;
      state.cards = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadStudyFileDetails.pending, (state) => {
        state.loadingFile = true;
        state.error = null;
      })
      .addCase(loadStudyFileDetails.fulfilled, (state, action) => {
        state.loadingFile = false;
        state.file = action.payload.file;
        state.topics = action.payload.topics;
      })
      .addCase(loadStudyFileDetails.rejected, (state, action) => {
        state.loadingFile = false;
        state.error = action.payload;
      })
      .addCase(beginStudySession.pending, (state) => {
        state.loadingCards = true;
        state.error = null;
      })
      .addCase(beginStudySession.fulfilled, (state, action) => {
        state.loadingCards = false;
        state.activeTopic = action.payload.topic;
        state.cards = action.payload.cards;
        const idx = state.topics.findIndex((t) => t._id === action.payload.topic._id);
        if (idx !== -1) {
          state.topics[idx] = {
            ...state.topics[idx],
            totalCards: action.payload.cards.length,
            learnedCards: action.payload.cards.filter((c) => c.learned).length,
          };
        }
      })
      .addCase(beginStudySession.rejected, (state, action) => {
        state.loadingCards = false;
        state.error = action.payload;
      })
      .addCase(selectTopicCards.pending, (state) => {
        state.loadingCards = true;
        state.error = null;
      })
      .addCase(selectTopicCards.fulfilled, (state, action) => {
        state.loadingCards = false;
        state.activeTopic = action.payload.topic;
        state.cards = action.payload.cards;
        const idx = state.topics.findIndex((t) => t._id === action.payload.topic._id);
        if (idx !== -1) {
          const learnedCount = action.payload.cards.filter((c) => c.learned).length;
          const totalCount = action.payload.cards.length;
          state.topics[idx] = {
            ...state.topics[idx],
            totalCards: totalCount,
            learnedCards: learnedCount,
            progressPercent: totalCount > 0 ? Math.round((learnedCount / totalCount) * 100) : 0,
          };
        }
      })
      .addCase(selectTopicCards.rejected, (state, action) => {
        state.loadingCards = false;
        state.error = action.payload;
      })
      .addCase(updateCardLearnedState.fulfilled, (state, action) => {
        const { card, topicProgress, fileProgress } = action.payload;
        const cIdx = state.cards.findIndex((c) => c._id === card._id);
        if (cIdx !== -1) state.cards[cIdx] = card;

        const tIdx = state.topics.findIndex((t) => t._id === card.topicId);
        if (tIdx !== -1) {
          state.topics[tIdx] = { ...state.topics[tIdx], ...topicProgress };
        }
        if (state.file) {
          state.file = { ...state.file, ...fileProgress };
        }
      });
  },
});

export const { clearStudyWorkspace } = studySlice.actions;
export default studySlice.reducer;
