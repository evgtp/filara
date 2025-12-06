import {
   createAsyncThunk,
   createSlice,
   type PayloadAction,
} from "@reduxjs/toolkit";
import { seminarsApi, type Seminar } from "../api/seminars";
import type { Dayjs } from "dayjs";

export interface ICreateSeminars {
   title: string;
   description: string;
   date: Dayjs | null;
   photo: string;
   status: "upcoming";
}

const initialState: ICreateSeminars = {
   title: "",
   description: "",
   date: null,
   photo: "",
   status: "upcoming",
};

export const createSeminar = createAsyncThunk<
   Seminar | undefined,
   ICreateSeminars,
   { rejectValue: string }
>("seminars/create", async (payload, { rejectWithValue }) => {
   try {
      const res = await seminarsApi.createSeminars(payload);
      return res;
   } catch (err: any) {
      const message =
         err?.response?.data?.message ??
         err?.message ??
         "Ошибка при создании семинара";
      return rejectWithValue(String(message));
   }
});

export const seminarsSlice = createSlice({
   name: "seminarsCreate",
   initialState,
   reducers: {
      resetCreateState: (state) => {
         state.title = "";
         state.description = "";
         state.date = null;
         state.photo = "";
      },
   },
   extraReducers: (builder) => {
      builder
         .addCase(createSeminar.fulfilled, (state) => {
            state.title = "";
            state.description = "";
            state.date = null;
            state.photo = "";
         })
         .addCase(createSeminar.rejected, (_state, action) => {
            console.error(action.payload);
         });
   },
});

export const { resetCreateState } = seminarsSlice.actions;
export default seminarsSlice.reducer;
