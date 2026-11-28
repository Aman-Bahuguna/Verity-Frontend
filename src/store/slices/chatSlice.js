import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createChatApi,
  deleteChatApi,
  fetchChatByIdApi,
  fetchChatsApi,
  sendChatMessageApi,
} from "../../api/chats.api";
import { extractApiError } from "../../api/client";
import { incrementLocalQueryCount } from "./authSlice";

export const loadFileChats = createAsyncThunk(
  "chat/loadChats",
  async (arg, { rejectWithValue }) => {
    try {
      const query = typeof arg === "string" ? { fileId: arg } : arg || {};
      return await fetchChatsApi(query);
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Unable to load conversations."));
    }
  }
);

export const openChatThread = createAsyncThunk(
  "chat/openThread",
  async (chatId, { rejectWithValue }) => {
    try {
      return await fetchChatByIdApi(chatId);
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Unable to open conversation."));
    }
  }
);

export const startNewChatThread = createAsyncThunk(
  "chat/startNew",
  async ({ fileId = null, sourceMode = "web", title } = {}, { rejectWithValue }) => {
    try {
      return await createChatApi({ fileId, sourceMode, title });
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Could not start academic chat."));
    }
  }
);

export const askGroundedQuestion = createAsyncThunk(
  "chat/askQuestion",
  async (
    { chatId, fileId = null, sourceMode = "web", question },
    { dispatch, rejectWithValue }
  ) => {
    try {
      let targetChatId = chatId;
      let createdChat = null;
      if (!targetChatId) {
        createdChat = await createChatApi({ fileId, sourceMode });
        targetChatId = createdChat._id;
      }
      const reply = await sendChatMessageApi(targetChatId, {
        question,
        sourceMode,
        fileId,
      });
      dispatch(incrementLocalQueryCount());
      return { createdChat, ...reply };
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Failed to resolve academic query."));
    }
  }
);

export const removeChatThread = createAsyncThunk(
  "chat/removeThread",
  async (chatId, { rejectWithValue }) => {
    try {
      await deleteChatApi(chatId);
      return chatId;
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Could not delete conversation."));
    }
  }
);

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    threads: [],
    activeChat: null,
    sending: false,
    loading: false,
    error: null,
  },
  reducers: {
    clearChatState(state) {
      state.threads = [];
      state.activeChat = null;
      state.sending = false;
      state.error = null;
    },
    resetActiveChat(state) {
      state.activeChat = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFileChats.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadFileChats.fulfilled, (state, action) => {
        state.loading = false;
        state.threads = action.payload;
      })
      .addCase(loadFileChats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(openChatThread.fulfilled, (state, action) => {
        state.activeChat = action.payload;
        state.error = null;
      })
      .addCase(startNewChatThread.fulfilled, (state, action) => {
        state.activeChat = action.payload;
        state.threads = [
          {
            _id: action.payload._id,
            fileId: action.payload.fileId,
            sourceMode: action.payload.sourceMode,
            title: action.payload.title,
            messageCount: 0,
            updatedAt: action.payload.updatedAt,
          },
          ...state.threads,
        ];
      })
      .addCase(askGroundedQuestion.pending, (state) => {
        state.sending = true;
        state.error = null;
      })
      .addCase(askGroundedQuestion.fulfilled, (state, action) => {
        state.sending = false;
        const { createdChat, chatId, title, sourceMode, userMessage, assistantMessage } =
          action.payload;

        if (createdChat) {
          state.activeChat = {
            ...createdChat,
            title,
            sourceMode,
            messages: [userMessage, assistantMessage],
          };
          state.threads = [
            {
              _id: chatId,
              fileId: createdChat.fileId,
              sourceMode,
              title,
              messageCount: 2,
              lastMessagePreview: assistantMessage.text.slice(0, 110),
              updatedAt: new Date().toISOString(),
            },
            ...state.threads,
          ];
        } else if (state.activeChat && state.activeChat._id === chatId) {
          state.activeChat.title = title || state.activeChat.title;
          state.activeChat.sourceMode = sourceMode || state.activeChat.sourceMode;
          state.activeChat.messages.push(userMessage, assistantMessage);
          const idx = state.threads.findIndex((t) => t._id === chatId);
          if (idx !== -1) {
            state.threads[idx].title = title || state.threads[idx].title;
            state.threads[idx].sourceMode = sourceMode || state.threads[idx].sourceMode;
            state.threads[idx].messageCount = state.activeChat.messages.length;
            state.threads[idx].lastMessagePreview = assistantMessage.text.slice(0, 110);
          }
        }
      })
      .addCase(askGroundedQuestion.rejected, (state, action) => {
        state.sending = false;
        state.error = action.payload;
      })
      .addCase(removeChatThread.fulfilled, (state, action) => {
        state.threads = state.threads.filter((t) => t._id !== action.payload);
        if (state.activeChat?._id === action.payload) {
          state.activeChat = null;
        }
      });
  },
});

export const { clearChatState, resetActiveChat } = chatSlice.actions;
export default chatSlice.reducer;
