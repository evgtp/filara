import type { AuthResponse } from "../api/auth";

export function isAuthResponse(obj: unknown): obj is AuthResponse {
   if (!obj || typeof obj !== "object") return false;
   const o = obj as Record<string, unknown>;
   if (typeof o.access_token !== "string") return false;
   if (!o.user_data || typeof o.user_data !== "object") return false;
   const u = o.user_data as Record<string, unknown>;
   if (typeof u.id !== "number") return false;
   if (typeof u.email !== "string") return false;
   return true;
}
