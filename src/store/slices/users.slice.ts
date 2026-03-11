import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../services/axiosBaseQuery";
import { ApiUserResponse, User } from "../../types/users.types";

interface UsersState {
  items: User[];
  selectedUser: User | null;
  filterName: string;
}

const initialState: UsersState = {
  items: [],
  selectedUser: null,
  filterName: "",
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.items = action.payload;
    },
    addUser: (state, action: PayloadAction<User>) => {
      state.items.push(action.payload);
    },
    updateUserLocal: (state, action: PayloadAction<User>) => {
      state.items = state.items.map((user) =>
        user.id === action.payload.id ? action.payload : user,
      );
    },
    deleteUserLocal: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((user) => user.id !== action.payload);
    },
    setSelectedUser: (state, action: PayloadAction<User | null>) => {
      state.selectedUser = action.payload;
    },
    setFilterName: (state, action: PayloadAction<string>) => {
      state.filterName = action.payload;
    },
  },
});

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => ({
        url: "/users",
        method: "GET",
      }),
      transformResponse: (response: ApiUserResponse[]) => {
        return response.map((user) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          status: Math.random() > 0.5 ? "active" : "inactive",
        }));
      },
    }),

    createUser: builder.mutation<User, Omit<User, "id">>({
      query: (body) => ({
        url: "/users",
        method: "POST",
        data: body,
      }),
    }),

    updateUser: builder.mutation<User, User>({
      query: (body) => ({
        url: `/users/${body.id}`,
        method: "PUT",
        data: body,
      }),
    }),

    deleteUser: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      transformResponse: (_, __, id) => ({
        success: true,
        id,
      }),
    }),
  }),
});

export const {
  useGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;

export const {
  setUsers,
  addUser,
  updateUserLocal,
  deleteUserLocal,
  setSelectedUser,
  setFilterName,
} = usersSlice.actions;

export const usersReducer = usersSlice.reducer;
