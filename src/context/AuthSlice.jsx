import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  user: null,
  role: null,
  status: false,
}
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload.user;
      state.role = action.payload.role;
      state.status = true;
    },
    logout: (state) => {
      state.user = null;
      state.role = null;
      state.status = false;
    },
    checkloggedin: (state, action) => {
      state.user = action.payload.user;
      state.role = action.payload.role;
      state.status = true;
    },
    updateUser: (state, action) => {
      state.user = action.payload;
    }

  },
});

export const { login, logout, checkloggedin, updateUser } = authSlice.actions;
export default authSlice.reducer;
