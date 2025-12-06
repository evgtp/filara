import type { FC } from "react";

interface IProps {
   username: String;
}

const MyError: FC<IProps> = ({ username }) => {
   if (username === "error") {
      throw new Error("Error");
   }
   return `Hi ${username}`;
};

export default MyError;
