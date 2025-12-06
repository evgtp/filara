import Checkbox, { type CheckboxProps } from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { purple } from "@mui/material/colors";
import { type FC } from "react";

interface Props extends CheckboxProps {
   label: string;
}

const MyCheckbox: FC<Props> = ({ label, ...props }) => {
   return (
      <>
         <FormControlLabel
            style={{ width: "175px" }}
            control={
               <Checkbox
                  {...props}
                  sx={{
                     color: purple[100],
                     "&.Mui-checked": {
                        color: purple.A100,
                     },
                  }}
               />
            }
            label={label}
         />
      </>
   );
};

export default MyCheckbox;
