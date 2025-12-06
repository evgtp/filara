import type { ButtonProps } from "@mui/material";
import Button from "@mui/material/Button";
import type { FC } from "react";

interface Props extends ButtonProps {
   textButton?: string;
}

const MyButton: FC<Props> = ({ textButton, ...props }) => {
   return <Button {...props}>{textButton}</Button>;
};

export default MyButton;
