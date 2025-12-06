import { useState, type FC } from "react";

import MyError from "./MyError";
import MyInput from "@/components/ui/input";

import { ErrorBoundary } from "react-error-boundary";

import ErrorFallback from "./ErrorFallback";

const ProductsPage: FC = () => {
   const [username, setUsername] = useState<string>("");

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setUsername(e.target.value);
   };

   return (
      <div>
         <label>
            {`Username: `}
            <MyInput
               type="text"
               placeholder={`type error`}
               value={username}
               onChange={handleChange}
            />
         </label>
         <ErrorBoundary
            FallbackComponent={ErrorFallback}
            // onReset={() => setUsername("")}
            resetKeys={[username]}
         >
            <MyError username={username} />
         </ErrorBoundary>
      </div>
   );
};

export default ProductsPage;
