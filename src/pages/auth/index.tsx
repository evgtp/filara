import type { FC } from "react";
import "./style.scss";
import Logo from "/image/auth_page/Logo.svg";
import AuthForm from "@/components/auth-form";

const AuthPage: FC = () => {
   return (
      <div className="modal-block__content">
         <div className="modal-block__logo-block">
            <img className="modal-block__logo" src={Logo} alt="logo" />
         </div>
         <AuthForm />
      </div>
   );
};

export default AuthPage;
