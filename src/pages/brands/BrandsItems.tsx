import React, { useEffect, useRef, useState } from "react";
import brandsStore from "@/storeMobX/brandsStore";
import {
   Box,
   IconButton,
   TableRow,
   TableCell,
   OutlinedInput,
   CircularProgress,
} from "@mui/material";
import EditIcon from "/image/brands_page/icon/edit-file.svg";
import DeleteIcon from "/image/brands_page/icon/delete-file.svg";
import CancelIcon from "/image/brands_page/icon/cancel-file.svg";
import SaveIcon from "/image/brands_page/icon/save-file.svg";
import UploadIcon from "/image/brands_page/icon/upload-file.svg";
import { observer } from "mobx-react-lite";
import useStyles, { styleBrands } from "./brand.style";

const BrandsItems: React.FC = () => {
   const { getBrandsAction, updateBrand, brands, deleteBrand } =
      brandsStore as any;
   const classes = useStyles();

   useEffect(() => {
      getBrandsAction();
   }, [getBrandsAction]);

   const [editingId, setEditingId] = useState<string | null>(null);
   const [editedNames, setEditedNames] = useState<Record<string, string>>({});

   const [editedFiles, setEditedFiles] = useState<
      Record<string, { preview?: string; file?: File | string }>
   >({});
   const [savingMap, setSavingMap] = useState<Record<string, boolean>>({});

   const createdPreviewsRef = useRef<Set<string>>(new Set());

   const startEdit = (item: any) => {
      const id = String(item.id);
      setEditingId(id);
      setEditedNames((p) => ({ ...p, [id]: item.name ?? "" }));
      setEditedFiles((p) => ({
         ...p,
         [id]: {
            preview: typeof item.icon === "string" ? item.icon : undefined,
            file: item.icon,
         },
      }));
   };

   const cancelEdit = (idRaw: string) => {
      const id = String(idRaw);
      setEditingId(null);

      setEditedNames((p) => {
         const copy = { ...p };
         delete copy[id];
         return copy;
      });

      setEditedFiles((p) => {
         const entry = p[id];
         if (!entry) return p;

         if (
            entry.preview &&
            entry.preview.startsWith("blob:") &&
            createdPreviewsRef.current.has(entry.preview)
         ) {
            URL.revokeObjectURL(entry.preview);
            createdPreviewsRef.current.delete(entry.preview);
         }

         const { [id]: _removed, ...rest } = p;
         return rest;
      });
   };

   const handleFileChange = (
      e: React.ChangeEvent<HTMLInputElement>,
      idRaw: string
   ) => {
      const id = String(idRaw);
      if (e.target.files && e.target.files.length > 0) {
         const file = e.target.files[0];

         const reader = new FileReader();
         reader.onload = () => {
            const result = reader.result as string;
            setEditedFiles((p) => {
               const prev = p[id];
               if (
                  prev &&
                  prev.preview &&
                  prev.preview.startsWith("blob:") &&
                  createdPreviewsRef.current.has(prev.preview)
               ) {
                  URL.revokeObjectURL(prev.preview);

                  createdPreviewsRef.current.delete(prev.preview);
               }
               return { ...p, [id]: { preview: result, file: result } };
            });
         };
         reader.readAsDataURL(file);

         e.currentTarget.value = "";
      }
   };

   const handleNameChange = (idRaw: string, value: string) => {
      const id = String(idRaw);
      setEditedNames((p) => ({ ...p, [id]: value }));
   };

   const getIconFromEntry = (
      fileEntry?: { file?: File | string | null } | null
   ): File | string | undefined => {
      if (!fileEntry) return undefined;
      const f = fileEntry.file;
      if (typeof f === "string" || f instanceof File) return f;
      return undefined;
   };

   const handleSave = async (item: any) => {
      const id = String(item.id);
      setSavingMap((s) => ({ ...s, [id]: true }));

      try {
         const name = editedNames[id] ?? undefined;
         const fileEntry = editedFiles[id];
         const icon: File | string | undefined = getIconFromEntry(fileEntry);

         await updateBrand(id, name, icon);

         cancelEdit(id);
      } catch (err: any) {
         console.error(err);
         alert("Ошибка при сохранении");
      } finally {
         setSavingMap((s) => ({ ...s, [id]: false }));
      }
   };

   const handleDelete = async (idRaw: string) => {
      const id = String(idRaw);
      if (!confirm("Удалить бренд?")) return;
      try {
         await deleteBrand(id);
      } catch (err) {
         console.error(err);
         alert("Ошибка при удалении");
      }
   };

   if (!brands) {
      return (
         <TableRow>
            <TableCell />
            <TableCell>Здесь пока нет брендов</TableCell>
            <TableCell />
            <TableCell />
         </TableRow>
      );
   }

   return brands.case({
      pending: () => (
         <TableRow>
            <TableCell />
            <TableCell>
               <CircularProgress />
            </TableCell>
            <TableCell />
            <TableCell />
         </TableRow>
      ),
      rejected: () => (
         <TableRow>
            <TableCell />
            <TableCell>Error</TableCell>
            <TableCell />
            <TableCell />
         </TableRow>
      ),
      fulfilled: (value: Array<any>) => (
         <>
            {value.map((item) => {
               const id = String(item.id);
               const isEditing = editingId === id;
               const preview = isEditing ? editedFiles[id]?.preview : undefined;

               return (
                  <TableRow key={id}>
                     <TableCell
                        component="th"
                        scope="row"
                        sx={styleBrands.tableCellPreviews}
                     >
                        <img
                           className={classes.imageItem}
                           src={preview ?? item.icon}
                           alt="item-icon"
                        />

                        {isEditing && (
                           <Box sx={styleBrands.box}>
                              <label style={{ cursor: "pointer" }}>
                                 <input
                                    id={`file-input-${id}`}
                                    type="file"
                                    accept="image/*, .jpg, .jpeg, .png"
                                    style={{ display: "none" }}
                                    onChange={(e) => handleFileChange(e, id)}
                                 />
                                 <img src={UploadIcon} alt="upload" />
                              </label>
                           </Box>
                        )}
                     </TableCell>

                     <TableCell sx={styleBrands.tableCell} align="left">
                        {isEditing ? (
                           <OutlinedInput
                              value={editedNames[id] ?? ""}
                              onChange={(e) =>
                                 handleNameChange(id, e.target.value)
                              }
                              style={{ width: 315 }}
                           />
                        ) : (
                           item.name
                        )}
                     </TableCell>

                     <TableCell align="center">
                        {isEditing ? (
                           <IconButton
                              onClick={() => handleSave(item)}
                              disabled={!!savingMap[id]}
                           >
                              {savingMap[id] ? (
                                 <CircularProgress size={20} />
                              ) : (
                                 <img src={SaveIcon} alt="save" />
                              )}
                           </IconButton>
                        ) : (
                           <IconButton
                              onClick={() => {
                                 startEdit(item);
                              }}
                           >
                              <img src={EditIcon} alt="edit" />
                           </IconButton>
                        )}
                     </TableCell>

                     <TableCell align="center">
                        {isEditing ? (
                           <IconButton
                              onClick={() => {
                                 cancelEdit(id);
                              }}
                           >
                              <img src={CancelIcon} alt="cancel" />
                           </IconButton>
                        ) : (
                           <IconButton onClick={() => handleDelete(id)}>
                              <img src={DeleteIcon} alt="delete" />
                           </IconButton>
                        )}
                     </TableCell>
                  </TableRow>
               );
            })}
         </>
      ),
   });
};

export default observer(BrandsItems);
