import { apiService } from "./axiosService";

export type Brands = {
   id: string;
   name: string;
   icon?: string | null;
   margin?: number;
};

export const brandsApi = {
   getAll: async (): Promise<Brands[]> => {
      const res = await apiService.get<Brands[]>("/brands");
      return res.data;
   },

   deleteItem: async (id: string): Promise<void> => {
      await apiService.delete(`/brands/${id}`);
   },

   addItem: async (payload: { name: string; icon?: File | string }) => {
      const fd = new FormData();
      fd.append("name", payload.name);

      if (payload.icon) fd.append("icon", payload.icon);

      const res = await apiService.post<Brands>("/brands", fd);
      return res.data;
   },

   updateItem: async (
      id: string,
      payload: { name?: string; icon?: File | string }
   ): Promise<Brands> => {
      const fd = new FormData();
      if (typeof payload.name === "string") fd.append("name", payload.name);
      if (payload.icon != null)
         fd.append("icon", payload.icon as File | string);

      const res = await apiService.put<Brands>(`/brands/${id}`, fd);
      return res.data;
   },
};
