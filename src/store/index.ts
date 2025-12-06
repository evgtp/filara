import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import seminarsReducer from "./seminarsSlice";

export const store = configureStore({
   reducer: {
      auth: authReducer,
      seminarsCreate: seminarsReducer,
   },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
