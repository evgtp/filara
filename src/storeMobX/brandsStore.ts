import type { Brands } from "@/api/brands";
import { makeAutoObservable } from "mobx";
import { brandsApi } from "@/api/brands";
import { fromPromise, type IPromiseBasedObservable } from "mobx-utils";

class BrandsStore {
   brands?: IPromiseBasedObservable<Brands[]>;

   constructor() {
      makeAutoObservable(this);
   }
   getBrandsAction = () => {
      this.brands = fromPromise(brandsApi.getAll());
   };
   addBrand = async (name: string, icon?: File | string) => {
      try {
         await brandsApi.addItem({ name, icon });
         this.getBrandsAction();
      } catch (e) {
         console.error("brands.addBrand error", e);
         throw e;
      }
   };
   deleteBrand = async (id: string) => {
      try {
         await brandsApi.deleteItem(id);
         this.getBrandsAction();
      } catch (e) {
         console.error("brands.deleteBrand error", e);
         throw e;
      }
   };
   updateBrand = async (id: string, name?: string, icon?: File | string) => {
      try {
         await brandsApi.updateItem(id, { name, icon });
         this.getBrandsAction();
      } catch (e) {
         console.error("brands.updateBrand error", e);
         throw e;
      }
   };
}

export default new BrandsStore();
