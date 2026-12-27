import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./features/auth/auth.slice";
import { setAccessTokenGetter } from "../api/apiClient";

import providersReducer from "./features/providers/providers.slice";

import modelsReducer from "./features/models/models.slice";

import chatReducer from "./features/chat/chat.slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    providers: providersReducer,
    models: modelsReducer,
    chat: chatReducer,
  },
});

setAccessTokenGetter(() => store.getState().auth.accessToken);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
