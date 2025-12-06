import {
   Box,
   IconButton,
   Paper,
   Table,
   TableBody,
   TableCell,
   TableContainer,
   TableHead,
   TableRow,
   Typography,
} from "@mui/material";
import DeleteIcon from "/image/seminars_page/icon/deleteIcon.svg";
import LikeIcon from "/image/seminars_page/icon/likeIcon.svg";
import type { Seminar, User } from "@/api/seminars";
import type { FC } from "react";
import { styleTable } from "./table.style";

type Col =
   | { key: "title"; label: string }
   | { key: "speaker"; label: string }
   | { key: "date"; label: string }
   | { key: "likes"; label: string }
   | { key: "phone"; label: string }
   | { key: "user"; label: string }
   | { key: "actions"; label: string };

interface Props {
   rows: Seminar[];
   users: User[];
   cols: Col[];
}

const MyTable: FC<Props> = ({ rows, users, cols }) => {
   const findUser = (id?: number) => users.find((u) => u.id === id);

   return (
      <Box>
         <Paper sx={styleTable.paper}>
            <TableContainer>
               <Table size="medium">
                  <TableHead sx={styleTable.tableHead}>
                     <TableRow>
                        {cols.map((c) => (
                           <TableCell key={c.key as string}>
                              <Typography variant="subtitle2">
                                 {c.label}
                              </Typography>
                           </TableCell>
                        ))}
                     </TableRow>
                  </TableHead>
                  {rows.length === 0 ? (
                     <Box sx={styleTable.boxTypography}>
                        <Typography>Здесь пока нет семинаров</Typography>
                     </Box>
                  ) : (
                     <TableBody>
                        {rows.map((r) => (
                           <TableRow key={r.id} hover>
                              {cols.map((c) => {
                                 switch (c.key) {
                                    case "title":
                                       return (
                                          <TableCell key="title">
                                             {r.title}
                                          </TableCell>
                                       );
                                    case "speaker": {
                                       const u = findUser(r.userId);
                                       return (
                                          <TableCell key="speaker">
                                             {u?.fullName ?? "—"}
                                          </TableCell>
                                       );
                                    }
                                    case "user": {
                                       const u = findUser(r.userId);
                                       return (
                                          <TableCell key="user">
                                             {u?.fullName ?? "—"}
                                          </TableCell>
                                       );
                                    }
                                    case "phone": {
                                       const u = findUser(r.userId);
                                       return (
                                          <TableCell key="phone">
                                             {u?.phone ?? "—"}
                                          </TableCell>
                                       );
                                    }
                                    case "date":
                                       return (
                                          <TableCell key="date">
                                             {r.date}
                                          </TableCell>
                                       );
                                    case "likes":
                                       return (
                                          <TableCell key="likes">
                                             <IconButton
                                                size="small"
                                                aria-label="like"
                                             >
                                                <img
                                                   src={LikeIcon}
                                                   alt="like-icon"
                                                />
                                             </IconButton>

                                             {r.likes ?? 0}
                                          </TableCell>
                                       );
                                    case "actions":
                                       return (
                                          <TableCell key={`actions-${r.id}`}>
                                             <IconButton
                                                size="small"
                                                color="error"
                                                onClick={() => {
                                                   console.warn(
                                                      "delete pressed",
                                                      r.id
                                                   );
                                                }}
                                                aria-label="delete"
                                             >
                                                <img
                                                   src={DeleteIcon}
                                                   alt="delete-icon"
                                                />
                                             </IconButton>
                                          </TableCell>
                                       );
                                 }
                              })}
                           </TableRow>
                        ))}
                     </TableBody>
                  )}
               </Table>
            </TableContainer>
         </Paper>
      </Box>
   );
};

export default MyTable;
