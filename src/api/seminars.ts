import dayjs, { Dayjs } from "dayjs";
import { apiService } from "./axiosService";

export type Seminar = {
   id: number;
   title: string;
   description?: string;
   date?: string;
   time?: string;
   photo?: File | string;
   userId?: number;
   status?: "upcoming" | "history" | "application";
   likes?: number;
};

export type User = {
   id: number;
   fullName?: string;
   phone?: string;
   email?: string;
   roleId?: number;
};

export type PageResult<T> = {
   items: T[];
   total: number;
};

export const seminarsApi = {
   getAll: async (): Promise<Seminar[]> => {
      const res = await apiService.get<Seminar[]>("/seminars");
      return res.data;
   },

   getUsers: async (): Promise<User[]> => {
      const res = await apiService.get<User[]>("/users");
      return res.data;
   },

   search: async (q: string): Promise<Seminar[]> => {
      const res = await apiService.get<Seminar[]>("/seminars", {
         params: { q },
      });
      return res.data;
   },

   getPage: async (
      page: number,
      limit: number,
      q?: string,
      status?: string
   ): Promise<PageResult<Seminar>> => {
      const params: Record<string, unknown> = {
         _page: page,
         _limit: limit,
      };
      if (q) params.q = q;
      if (status) params.status = status;

      const res = await apiService.get<Seminar[]>("/seminars", { params });
      const total = Number(res.headers["x-total-count"] ?? res.data.length);
      return { items: res.data, total };
   },
   createSeminars: async (payload: {
      title: string;
      description: string;
      date: dayjs.Dayjs;
      photo: string;
   }): Promise<Seminar> => {
      const fd: any = {
         title: payload.title,
         description: payload.description ?? "",
         date: payload.date
            ? dayjs.isDayjs(payload.date)
               ? (payload.date as Dayjs).format("DD.MM.YYYY")
               : String(payload.date)
            : undefined,
         status: "upcoming",
      };

      if (payload.photo) {
         if (typeof payload.photo === "string") fd.photo = payload.photo;
      }

      const res = await apiService.post<Seminar>("/seminars", fd);
      return res.data;
   },
};
