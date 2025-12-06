import { type FC } from "react";
import { Route, Routes } from "react-router-dom";
import AuthPage from "@/pages/auth";
import HomePage from "@/pages/home";
import MySideBar from "@/components/ui/sidebar";
import ProductsPage from "@/pages/products";
import UsersPage from "@/pages/users";
import CategoriesPage from "@/pages/categories";
import CitiesPage from "@/pages/cities";
import BrandsPage from "@/pages/brands";
import ProtocolsPage from "@/pages/protocols";
import OrdersPage from "@/pages/orders";
import BannersPage from "@/pages/banners";
import SeminarsPage from "@/pages/seminars";
import PromoCodesPage from "@/pages/promo_codes";
import SettingPage from "@/pages/settings";

import ApplicationIcon from "@/components/ui/sidebar/components/ApplicationsIcon";
import ProductsIcon from "@/components/ui/sidebar/components/ProductsIcon";
import UsersIcon from "@/components/ui/sidebar/components/UsersIcon";
import CategoriesIcon from "@/components/ui/sidebar/components/CategoriesIcon";
import CitiesIcon from "@/components/ui/sidebar/components/CitiesIcon";
import BrandsIcon from "@/components/ui/sidebar/components/BrandsIcon";
import ProtocolsIcon from "@/components/ui/sidebar/components/ProtocolsIcon";
import OrdersIcon from "@/components/ui/sidebar/components/OrdersIcon";
import BannersIcon from "@/components/ui/sidebar/components/BannersIcon";
import SeminarsIcon from "@/components/ui/sidebar/components/SeminarsIcon";
import PromoCodesIcon from "@/components/ui/sidebar/components/PromoCodesIcon";
import SettingsIcon from "@/components/ui/sidebar/components/SettingIcon";
import PrivateRoute from "@/hoc/PrivateRoute";

const AppRouters: FC = () => {
   const isLoggedIn = Boolean(localStorage.getItem("access_token"));

   const routes = [
      "home",
      "products",
      "users",
      "categories",
      "cities",
      "brands",
      "protocols",
      "orders",
      "banners",
      "seminars",
      "promo-codes",
      "setting",
   ];
   const text = [
      "Заявки",
      "Продукты",
      "Пользователи",
      "Категории",
      "Города",
      "Бренды",
      "Протоколы",
      "Заказы",
      "Баннеры",
      "Семинары",
      "Промокоды",
      "Настройки",
   ];
   const icons = [
      ApplicationIcon,
      ProductsIcon,
      UsersIcon,
      CategoriesIcon,
      CitiesIcon,
      BrandsIcon,
      ProtocolsIcon,
      OrdersIcon,
      BannersIcon,
      SeminarsIcon,
      PromoCodesIcon,
      SettingsIcon,
   ];
   return (
      <>
         <Routes>
            <Route path="/" element={<AuthPage />}></Route>
            <Route
               element={
                  <PrivateRoute isAuth={isLoggedIn}>
                     <MySideBar
                        routePath={routes}
                        textPrimary={text}
                        linkIcons={icons}
                     />
                  </PrivateRoute>
               }
            >
               <Route index path="home" element={<HomePage />} />
               <Route path="products" element={<ProductsPage />} />
               <Route path="users" element={<UsersPage />} />
               <Route path="categories" element={<CategoriesPage />} />
               <Route path="cities" element={<CitiesPage />} />
               <Route path="brands" element={<BrandsPage />} />
               <Route path="protocols" element={<ProtocolsPage />} />
               <Route path="orders" element={<OrdersPage />} />
               <Route path="banners" element={<BannersPage />} />
               <Route path="seminars" element={<SeminarsPage />} />
               <Route path="promo-codes" element={<PromoCodesPage />} />
               <Route path="setting" element={<SettingPage />} />
            </Route>
         </Routes>
      </>
   );
};

export default AppRouters;
