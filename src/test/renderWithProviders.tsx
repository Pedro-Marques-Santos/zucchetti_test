import React, { PropsWithChildren } from "react";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import { usersApi, usersReducer } from "../store/slices/users.slice";

type RenderOptions = {
  preloadedState?: {
    users: {
      items: Array<{
        id: number;
        name: string;
        email: string;
        status: "active" | "inactive";
      }>;
      selectedUser: {
        id: number;
        name: string;
        email: string;
        status: "active" | "inactive";
      } | null;
      filterName: string;
    };
  };
};

export function renderWithProviders(
  ui: React.ReactElement,
  { preloadedState }: RenderOptions = {},
) {
  const store = configureStore({
    reducer: {
      users: usersReducer,
      [usersApi.reducerPath]: usersApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(usersApi.middleware),
    preloadedState,
  });

  function Wrapper({ children }: PropsWithChildren) {
    return (
      <Provider store={store}>
        <MemoryRouter>{children}</MemoryRouter>
      </Provider>
    );
  }

  return {
    store,
    ...render(ui, { wrapper: Wrapper }),
  };
}
