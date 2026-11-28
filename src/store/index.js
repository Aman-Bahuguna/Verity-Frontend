import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import libraryReducer from "./slices/librarySlice";
import studyReducer from "./slices/studySlice";
import chatReducer from "./slices/chatSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    library: libraryReducer,
    study: studyReducer,
    chat: chatReducer,
  },
});
