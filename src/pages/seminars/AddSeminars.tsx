import MyButton from "@/components/ui/button";
import MyInput from "@/components/ui/input";
import { DevTool } from "@hookform/devtools";
import { Box, FormHelperText } from "@mui/material";
import { useForm, type SubmitHandler } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import DateIcon from "./icon/DateIcon";
import { useState } from "react";
import { createSeminar, type ICreateSeminars } from "@/store/seminarsSlice";
import { useAppDispatch } from "@/store/hooks";
import { styleAddSeminars } from "./addSeminars.style";

interface IMyForm {
   title: string;
   description: string;
   date: Dayjs | null;
   photo: File | string;
}

interface IProps {
   setOpen: (value: boolean) => void;
}

const AddSeminars = ({ setOpen }: IProps) => {
   const [date, setDate] = useState<Dayjs | null>(null);
   const [fileName, setFileName] = useState<string | null>(
      "Вставте ссылку на Google Drive"
   );
   const dispatch = useAppDispatch();

   const {
      register,
      control,
      handleSubmit,
      formState: { errors },
      reset,
      setError,
   } = useForm<IMyForm>({ defaultValues: {} });

   const onSubmit: SubmitHandler<IMyForm> = async (values) => {
      const seminarData: ICreateSeminars = {
         title: values.title,
         description: values.description,
         date: date,
         photo: fileName || "",
         status: "upcoming",
      };

      try {
         const resultAction = await dispatch(createSeminar(seminarData));
         if (createSeminar.fulfilled.match(resultAction)) {
            setOpen(false);
            reset();
            setFileName("");
            setDate(null);
         } else {
            console.error(
               "Ошибка при создании семинара:",
               resultAction.payload
            );
         }
      } catch (error) {
         console.error("Ошибка:", error);
      }
   };
   return (
      <>
         <Box
            sx={styleAddSeminars.box}
            component="form"
            noValidate
            autoComplete="off"
            onSubmit={handleSubmit(onSubmit)}
         >
            <Box sx={styleAddSeminars.boxButton}>
               <MyButton
                  textButton="Удалить"
                  variant="contained"
                  sx={styleAddSeminars.buttonDelete}
               />
               <MyButton
                  textButton="Сохранить"
                  variant="contained"
                  type="submit"
                  sx={styleAddSeminars.buttonSave}
               />
            </Box>
            <Box sx={styleAddSeminars.inputBox}>
               <MyInput
                  textLabel="Название*"
                  type="text"
                  placeholder="Название семинара"
                  sx={styleAddSeminars.input}
                  inputProps={{
                     ...register("title", { required: "Это поле обязательно" }),
                  }}
                  error={!!errors.title}
                  helperText={
                     errors?.title && <span>{errors.title.message}</span>
                  }
               />
               <MyInput
                  textLabel="Краткое описание*"
                  type="text"
                  placeholder="Опишите семинар"
                  sx={styleAddSeminars.input}
                  inputProps={{
                     ...register("description", {
                        required: "Это поле обязательно",
                     }),
                  }}
                  error={!!errors.description}
                  helperText={
                     errors?.description && (
                        <span>{errors.description.message}</span>
                     )
                  }
               />
               <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <FormHelperText id="outlined-label-helper-text">
                     Дата*
                  </FormHelperText>
                  <DatePicker
                     slots={{ openPickerButton: DateIcon }}
                     value={date}
                     onChange={setDate}
                     referenceDate={dayjs("2022-04-17")}
                     sx={styleAddSeminars.input}
                  />
               </LocalizationProvider>
               <MyInput
                  textLabel="Размер фото 402x387 px PNG, JPG, JPEG"
                  type="file"
                  textLabelHelper="Фото*"
                  setFileName={setFileName}
                  fileName={fileName}
                  sx={styleAddSeminars.input}
               />
            </Box>
         </Box>
         <DevTool control={control} />
      </>
   );
};

export default AddSeminars;
