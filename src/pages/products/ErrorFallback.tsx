import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const ErrorFallback = ({ error, resetErrorBoundary }) => {
   const navigate = useNavigate();
   const handleButton = () => {
      navigate(-1);
   };
   return (
      <div role="alert">
         <p>Something went wrong:</p>
         <pre style={{ color: "red" }}>{error.message}</pre>
         <Button variant="contained" onClick={resetErrorBoundary}>
            try again
         </Button>
         <Button variant="outlined" onClick={handleButton}>
            Вернуться назад
         </Button>
      </div>
   );
};

export default ErrorFallback;
