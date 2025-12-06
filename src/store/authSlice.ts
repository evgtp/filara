import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface UserState {
   user: {
      id: number;
      name: string;
      email: string;
      role?: string;
   } | null;
}

function loadInitialUserState(): UserState {
   if (typeof window === "undefined") return { user: null };

   try {
      const rawUser = localStorage.getItem("user_data");
      const user = rawUser ? JSON.parse(rawUser) : null;
      if (user && typeof user.id !== "number") {
         console.warn("Invalid user data in localStorage — ignoring");
         return { user: null };
      }
      return { user };
   } catch (e) {
      console.warn("Failed to read or parse localStorage user_data:", e);
      return { user: null };
   }
}

const initialState: UserState = loadInitialUserState();

const authSlice = createSlice({
   name: "auth",
   initialState,
   reducers: {
      setUser(state, action: PayloadAction<{ user: UserState["user"] }>) {
         state.user = action.payload.user;
      },
      clearUser(state) {
         state.user = null;
         if (typeof window !== "undefined") {
            localStorage.removeItem("access_token");
         }
      },
   },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
