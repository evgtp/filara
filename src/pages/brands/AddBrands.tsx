import { Box } from "@mui/material";
import MyButton from "@/components/ui/button";
import MyInput from "@/components/ui/input";
import { useForm } from "react-hook-form";

import { DevTool } from "@hookform/devtools";

import brandsStore from "@/storeMobX/brandsStore";
import { useState } from "react";
import { styleBrands } from "./brand.style";

interface FormAddBrand {
   name: string;
   file?: string | null;
}

const AddBrands = () => {
   const {
      register,
      control,
      handleSubmit,
      reset,
      formState: { errors },
   } = useForm<FormAddBrand>({
      defaultValues: { name: "" },
   });

   const { addBrand } = brandsStore;

   const [fileName, setFileName] = useState<string | null>(
      "Загрузите логотип бренда"
   );

   const onSubmit = async (values: FormAddBrand) => {
      try {
         const newBrand = {
            id: Date.now().toString(),
            name: values.name,
            icon: fileName,
            margin: 0,
         };

         addBrand(newBrand.name, newBrand.icon);
         console.log(newBrand);

         reset();
         setFileName("Загрузите логотип бренда");
      } catch (err: unknown) {
         console.error(err);
      }
   };

   return (
      <div>
         <Box
            component="form"
            noValidate
            style={styleBrands.boxForm}
            onSubmit={handleSubmit(onSubmit)}
         >
            <MyInput
               type="text"
               placeholder="Введите название бренда"
               inputProps={{
                  ...register("name", { required: "Это поле обязательно" }),
               }}
               style={styleBrands.inputText}
               error={!!errors.name}
               helperText={
                  errors?.name && (
                     <span className="name">{errors.name.message}</span>
                  )
               }
            />
            <MyInput
               type="file"
               fileName={fileName}
               placeholder="Загрузите логотип бренда"
               textLabel="Размер логотипа 500x500 px PNG, JPG, JPEG"
               setFileName={setFileName}
            />
            <MyButton
               textButton="Добавить бренд"
               variant="contained"
               color="secondary"
               type="submit"
               style={{
                  border: "1px solid #BD68CA",
                  background: "#C06ECC",
                  width: "314px",
                  height: "40px",
                  textTransform: "none",
               }}
            />
         </Box>
         <DevTool control={control} />
      </div>
   );
};

export default AddBrands;
