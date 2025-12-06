import React, { forwardRef, useState, type ReactNode } from "react";
import "./style.scss";
import {
   Box,
   Button,
   FormHelperText,
   IconButton,
   InputAdornment,
   OutlinedInput,
   type OutlinedInputProps,
} from "@mui/material";
import VisibilityIcon from "/image/auth_page/icon/visibility-sharp.svg";
import VisibilityOffIcon from "/image/auth_page/icon/visibility-off-sharp.svg";
import AttachFile from "/image/brands_page/icon/attach-file.svg";
import { styleInput } from "./input.style";

interface MyInputProps extends OutlinedInputProps {
   htmlFor?: string;
   textLabel?: ReactNode;
   helperText?: ReactNode;
   className?: string;
   startAdornment?: ReactNode;
   endAdornment?: ReactNode;
   fileName?: string | null;
   setFileName?: React.Dispatch<React.SetStateAction<string | null>>;
   textLabelHelper?: string;
}

const MyInput = forwardRef<HTMLInputElement, MyInputProps>(
   (
      {
         textLabel,
         helperText,
         startAdornment,
         endAdornment,
         name,
         className,
         id,
         type,
         size,
         fileName,
         setFileName,
         textLabelHelper,
         ...props
      },
      ref
   ) => {
      const [showPassword, setShowPassword] = useState(false);

      const handleClickShowPassword = () => setShowPassword((s) => !s);

      const handleMouseDownPassword = (
         event: React.MouseEvent<HTMLButtonElement>
      ) => {
         event.preventDefault();
      };

      const handleMouseUpPassword = (
         event: React.MouseEvent<HTMLButtonElement>
      ) => {
         event.preventDefault();
      };

      const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
         const file = e.target.files?.[0];
         if (file) {
            const reader = new FileReader();
            reader.onload = (ev: ProgressEvent<FileReader>) => {
               const result = ev.target?.result ?? null;
               if (typeof result === "string") {
                  setFileName?.(result);
               } else if (result) {
                  setFileName?.(String(result));
               } else {
                  setFileName?.(null);
               }
            };
            reader.readAsDataURL(file);
         }
      };

      return (
         <div className={className ?? "auth-input__container"}>
            {type === "password" && (
               <>
                  <FormHelperText id="outlined-label-helper-text">
                     {textLabel}
                  </FormHelperText>
                  <OutlinedInput
                     id="outlined-adornment-password"
                     inputRef={ref}
                     type={showPassword ? "text" : "password"}
                     {...props}
                     endAdornment={
                        <InputAdornment position="end">
                           <IconButton
                              aria-label={
                                 showPassword
                                    ? "hide the password"
                                    : "display the password"
                              }
                              onClick={handleClickShowPassword}
                              onMouseDown={handleMouseDownPassword}
                              onMouseUp={handleMouseUpPassword}
                              edge="end"
                           >
                              {showPassword ? (
                                 <img
                                    src={VisibilityOffIcon}
                                    alt="visibility-off-icon"
                                 />
                              ) : (
                                 <img
                                    src={VisibilityIcon}
                                    alt="visibility-icon"
                                 />
                              )}
                           </IconButton>
                        </InputAdornment>
                     }
                  />
                  <FormHelperText
                     style={styleInput.formHelper}
                     id="outlined-label-helper-text"
                  >
                     {helperText}
                  </FormHelperText>
               </>
            )}
            {type === "email" && (
               <>
                  <FormHelperText id="outlined-label-helper-text">
                     {textLabel}
                  </FormHelperText>
                  <OutlinedInput inputRef={ref} {...props} />
                  <FormHelperText
                     style={styleInput.formHelperText}
                     id="outlined-label-helper-text"
                  >
                     {helperText}
                  </FormHelperText>
               </>
            )}
            {type === "file" && (
               <Box>
                  <FormHelperText
                     style={styleInput.label}
                     id="outlined-label-helper-file"
                  >
                     {textLabelHelper}
                  </FormHelperText>
                  <Button
                     component="label"
                     role={undefined}
                     id={id}
                     variant="contained"
                     style={styleInput.button}
                     tabIndex={-1}
                     endIcon={<img src={AttachFile} alt="attach" />}
                  >
                     {fileName}
                     <OutlinedInput
                        type="file"
                        onChange={handleFileChange}
                        style={styleInput.inputFile}
                        inputProps={{ accept: "image/*, .jpg, .jpeg, .png" }}
                        inputRef={ref}
                     />
                  </Button>
                  {textLabel && (
                     <FormHelperText id="outlined-label-helper-file">
                        {textLabel}
                     </FormHelperText>
                  )}
               </Box>
            )}
            {type === "text" && (
               <>
                  <FormHelperText id="outlined-label-helper-text">
                     {textLabel}
                  </FormHelperText>
                  <OutlinedInput
                     id="outlined-adornment-name"
                     inputRef={ref}
                     {...props}
                  />
                  <FormHelperText
                     style={styleInput.formHelperText}
                     id="outlined-label-helper-text"
                  >
                     {helperText}
                  </FormHelperText>
               </>
            )}
         </div>
      );
   }
);

export default MyInput;
