import React, { useEffect, useState, type FC } from "react";
import {
   Box,
   IconButton,
   InputBase,
   Paper,
   Tabs,
   Tab,
   TablePagination,
   Modal,
} from "@mui/material";
import SearchIcon from "/image/seminars_page/icon/searchIcon.svg";
import ClearIcon from "/image/seminars_page/icon/clearIcon.svg";
import MyTable from "@/components/ui/table";
import { seminarsApi, type Seminar, type User } from "@/api/seminars";
import MyButton from "@/components/ui/button";
import { styleSeminars } from "./seminars.styles";
import useStyles from "./seminars.styles";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import AddSeminars from "./AddSeminars";

const ROWS_PER_PAGE_OPTIONS = [10, 20, 50];
const DEFAULT_ROWS_PER_PAGE = 10;

const SeminarsPage: FC = () => {
   const [tab, setTab] = useState<string>("upcoming");
   const [rows, setRows] = useState<Seminar[]>([]);
   const [total, setTotal] = useState<number>(0);
   const [users, setUsers] = useState<User[]>([]);
   const [search, setSearch] = useState("");
   const [page, setPage] = useState(0);
   const [rowsPerPage, setRowsPerPage] = useState<number>(
      DEFAULT_ROWS_PER_PAGE
   );
   const classes = useStyles();
   const debouncedSearch = useDebouncedValue(search, 500);

   const [open, setOpen] = useState(false);
   const handleOpen = () => setOpen(true);
   const handleClose = () => setOpen(false);

   const TABS = [
      { value: "upcoming", label: "Будущие" },
      { value: "history", label: "История" },
      { value: "application", label: "Заявки на семинар" },
   ];

   useEffect(() => {
      let mounted = true;
      seminarsApi
         .getUsers()
         .then((u) => {
            if (!mounted) return;
            setUsers(u);
         })
         .catch((e) => console.error(e));
      return () => {
         mounted = false;
      };
   }, []);

   useEffect(() => {
      let mounted = true;
      const serverPage = page + 1;

      seminarsApi
         .getPage(serverPage, rowsPerPage, debouncedSearch || undefined, tab)
         .then((res) => {
            if (!mounted) return;
            setRows(res.items);
            setTotal(res.total);
            const maxPage = Math.max(0, Math.ceil(res.total / rowsPerPage) - 1);
            if (page > maxPage) {
               setPage(maxPage);
            }
         })
         .catch((e) => {
            console.error(e);
            if (!mounted) return;
         });

      return () => {
         mounted = false;
      };
   }, [tab, page, rowsPerPage, debouncedSearch]);

   useEffect(() => {
      setPage(0);
   }, [tab, debouncedSearch, rowsPerPage]);

   const handleChangeTab = (_: React.SyntheticEvent, value: string) => {
      setTab(value);
   };

   const handleClearSearch = () => setSearch("");

   function defaultLabelDisplayedRows() {
      return (
         <span className={classes.p}>
            <span className={classes.spanText}>Страница</span>
            <span className={classes.spanActive}>{page + 1}</span>
            <span className={classes.spanDisabled}>
               из
               <span className={classes.span}>
                  {Math.ceil(total / rowsPerPage)}
               </span>
            </span>
         </span>
      );
   }

   const colsForTab = (t: string) => {
      switch (t) {
         case "upcoming":
            return [
               { key: "title", label: "Название" },
               { key: "speaker", label: "Спикер" },
               { key: "date", label: "Дата" },
               { key: "actions", label: "" },
            ] as any;
         case "history":
            return [
               { key: "title", label: "Название" },
               { key: "date", label: "Дата" },
               { key: "likes", label: "Лайки" },
               { key: "actions", label: "" },
            ] as any;
         case "application":
            return [
               { key: "title", label: "Название семинара" },
               { key: "user", label: "Пользователь" },
               { key: "phone", label: "Номер телефона" },
               { key: "date", label: "Дата" },
            ] as any;
         default:
            return [] as any;
      }
   };
   return (
      <Box sx={styleSeminars.boxMain}>
         <Box sx={styleSeminars.boxContainer}>
            <Box sx={styleSeminars.boxInput}>
               <Paper
                  component="form"
                  sx={styleSeminars.paper}
                  onSubmit={(e) => e.preventDefault()}
               >
                  <IconButton type="button" aria-label="search">
                     <img src={SearchIcon} alt="search-icon" />
                  </IconButton>
                  <InputBase
                     sx={styleSeminars.inputBase}
                     placeholder="Поиск по семинарам"
                     inputProps={{ "aria-label": "поиск по семинарам" }}
                     value={search}
                     onChange={(e) => setSearch(e.target.value)}
                  />

                  <IconButton
                     size="medium"
                     onClick={handleClearSearch}
                     aria-label="clear"
                  >
                     <img src={ClearIcon} alt="clear-icon" />
                  </IconButton>
               </Paper>
            </Box>
            <Box sx={styleSeminars.boxWrapperTabsAndPagination}>
               <Tabs
                  value={tab}
                  onChange={handleChangeTab}
                  aria-label="seminar-tabs"
                  textColor="secondary"
                  indicatorColor="secondary"
                  sx={styleSeminars.tabs}
               >
                  {TABS.map((t) => (
                     <Tab key={t.value} label={t.label} value={t.value} />
                  ))}
               </Tabs>
               <TablePagination
                  component="div"
                  count={total}
                  page={page}
                  sx={styleSeminars.tablePagination}
                  onPageChange={(_e, newPage) => setPage(newPage)}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={(e) => {
                     const next = parseInt(e.target.value, 10);
                     setRowsPerPage(Math.max(10, next));
                     setPage(0);
                  }}
                  rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
                  labelRowsPerPage="Показывать"
                  labelDisplayedRows={defaultLabelDisplayedRows}
               />
            </Box>
            <Box>
               {tab !== "application" && (
                  <MyButton
                     textButton="Добавить семинар"
                     variant="contained"
                     color="secondary"
                     sx={styleSeminars.myButton}
                     onClick={handleOpen}
                  />
               )}
               <Modal
                  open={open}
                  onClose={handleClose}
                  aria-labelledby="parent-modal-title"
                  aria-describedby="parent-modal-description"
               >
                  <AddSeminars setOpen={setOpen} />
               </Modal>
            </Box>
            <Box>
               <MyTable rows={rows} users={users} cols={colsForTab(tab)} />
            </Box>
         </Box>
      </Box>
   );
};

export default SeminarsPage;
