import MyButton from "@/components/ui/button";
import type { FC } from "react";
import { useContext } from "react";
import { EmailContext } from "@/EmailContext/Index";

const HomePage: FC = () => {
   let { userEmail } = useContext(EmailContext);

   const handleClick = () => {
      userEmail = "";
   };
   return (
      <div>
         <p>{userEmail}</p>
         <MyButton
            onClick={handleClick}
            textButton="Удалить email"
            variant="contained"
            color="secondary"
         />
      </div>
   );
};

export default HomePage;
