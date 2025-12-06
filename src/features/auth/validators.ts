import type { RegisterOptions } from "react-hook-form";
import type { AuthFormValues } from "./types";

export const validators: {
   email: RegisterOptions<AuthFormValues, "email">;
   password: RegisterOptions<AuthFormValues, "password">;
} = {
   email: {
      required: "Поле обязательное для ввода",
      minLength: { value: 6, message: "Длинна email менее 6 символов" },
      maxLength: { value: 50, message: "Длинна email более 50 символов" },
      pattern: {
         value: /^(([^<>()[$$\\.,;:\s@"]+(\.[^<>()[$$\\.,;:\s@"]+)*)|(".+"))@(($$[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
         message: "Введите корректный email",
      },
   },
   password: {
      required: "Поле обязательное для ввода",
      minLength: { value: 6, message: "Длинна пароля менее 6 символов" },
   },
};
