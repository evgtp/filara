import { api } from "./axiosClient";
import axios from "axios";

export interface LoginDto {
   email: string;
   password: string;
}

export interface UserData {
   id: number;
   name: string;
   email: string;
   password?: string;
   role?: string;
}

export interface AuthResponse {
   access_token: string;
   user_data: UserData;
}

export async function loginRequest(payload: LoginDto): Promise<AuthResponse> {
   try {
      const { data } = await api.post<AuthResponse>("/auth/login", payload);
      return data;
   } catch (error) {
      if (axios.isAxiosError(error)) {
         const serverMsg =
            (error.response && error.response.data?.message) ||
            (error.response && error.response.data) ||
            error.message;
         throw new Error(String(serverMsg) || "Network or server error");
      }
      throw new Error("Unknown error");
   }
}
