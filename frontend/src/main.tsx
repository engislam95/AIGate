import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";

import { store } from "./app/store/store";
import { router } from "./app/router";
import { getCurrentUser } from "./app/store/features/auth/auth.actions";

import "./index.css";

const initializeApp = () => {
  const { accessToken } = store.getState().auth;

  if (accessToken) {
    store.dispatch(getCurrentUser());
  }
};

initializeApp();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
