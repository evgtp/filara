import { type FC, type JSX } from "react";
import { Navigate, useLocation } from "react-router-dom";

interface Props {
   isAuth: boolean;
   children: JSX.Element;
}
const PrivateRoute: FC<Props> = ({ isAuth, children }) => {
   const location = useLocation();

   return isAuth ? (
      children
   ) : (
      <Navigate to="/" replace state={{ from: location }} />
   );
};

export default PrivateRoute;
