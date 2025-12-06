import { createTheme, ThemeProvider } from "@mui/material";
import "./App.scss";
import AppRouters from "./appRouters";
import { useAppSelector } from "./store/hooks";
import { EmailContext } from "./EmailContext/Index";
import { useState } from "react";

const App = () => {
   const theme = createTheme({
      breakpoints: {
         values: {
            xs: 320,
            sm: 769,
            md: 900,
            lg: 1200,
            xl: 1536,
         },
      },
   });

   const email = useAppSelector((state) => state.auth.user?.email);
   const [userEmail, setUserEmail] = useState(email);

   return (
      <EmailContext.Provider value={{ userEmail }}>
         <ThemeProvider theme={theme}>
            <div className="app">
               <AppRouters />
            </div>
         </ThemeProvider>
      </EmailContext.Provider>
   );
};

export default App;
