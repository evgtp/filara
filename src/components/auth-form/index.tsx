import { type FC } from "react";
import MyInput from "@/components/ui/input";
import "./style.scss";
import MyCheckbox from "@/components/ui/checkbox";
import { Box, Link } from "@mui/material";
import MyButton from "../ui/button";
import { useForm, type FieldErrors, type SubmitHandler } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/authSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { loginRequest } from "@/api/auth";
import { isAuthResponse } from "@/utils/validateAuthResponse";
import { authFormStyles } from "./styles/authFormStyles";
import { validators } from "@/features/auth/validators";

interface MyForm {
   email: string;
   password: string;
}

const AuthForm: FC = () => {
   const dispatch = useAppDispatch();
   const navigate = useNavigate();
   const location = useLocation();
   const fromPage = location.state?.from?.pathname || "/home";
   const {
      register,
      control,
      handleSubmit,
      formState: { errors },
      reset,
      setError,
   } = useForm<MyForm>({
      defaultValues: {},
   });

   const onSubmit: SubmitHandler<MyForm> = async (data) => {
      try {
         const res = await loginRequest(data);

         if (!isAuthResponse(res)) {
            throw new Error("Некорректный ответ от сервера");
         }

         localStorage.setItem("access_token", res.access_token);

         dispatch(setUser({ user: res.user_data }));
         navigate(fromPage, { replace: true });
         reset();
      } catch (err: unknown) {
         const message =
            err instanceof Error
               ? err.message
               : typeof err === "string"
               ? err
               : "Ошибка входа";
         setError("email", { type: "server", message });
      }
   };

   const onError = (errors: FieldErrors<MyForm>) => {
      console.log({ errors });
   };
   return (
      <div className="modal-block__auth-block">
         <h4 className="modal-block__auth-title">Вход в учётную запись</h4>
         <div className="modal-auth__content">
            <Box
               component="form"
               onSubmit={handleSubmit(onSubmit, onError)}
               noValidate
               className="modal-auth__form"
            >
               <MyInput
                  textLabel="E-mail"
                  type="email"
                  className="form__email-input form__input"
                  placeholder="Введите свой e-mail"
                  inputProps={{
                     ...register("email", validators.email),
                  }}
                  error={!!errors.email}
                  helperText={
                     errors?.email && (
                        <span className="email">{errors.email.message}</span>
                     )
                  }
                  style={authFormStyles.input}
               />
               <MyInput
                  textLabel="Пароль"
                  type="password"
                  placeholder="Введите пароль"
                  className="form__password-input form__input"
                  inputProps={{
                     ...register("password", validators.password),
                  }}
                  style={authFormStyles.input}
                  error={!!errors.password}
                  helperText={
                     errors?.password && (
                        <span className="password" role="alert">
                           {errors.password.message}
                        </span>
                     )
                  }
               />
               <MyCheckbox label="Запомнить меня" />
               <div className="form__button-block">
                  <MyButton
                     textButton="Войти"
                     variant="contained"
                     color="secondary"
                     type="submit"
                     style={authFormStyles.button}
                  />
                  <Link style={authFormStyles.link} href="#" underline="none">
                     Забыли пароль?
                  </Link>
               </div>
            </Box>
            <DevTool control={control} />
         </div>
      </div>
   );
};

export default AuthForm;
