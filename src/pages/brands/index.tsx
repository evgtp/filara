import {
   Paper,
   Table,
   TableBody,
   TableCell,
   TableContainer,
   TableHead,
   TableRow,
} from "@mui/material";
import { Box } from "@mui/material";

import BrandsItems from "./BrandsItems";
import { styleBrands } from "./brand.style";
import AddBrands from "./AddBrands";

const BrandsPage = () => {
   return (
      <Box width={"100%"}>
         <AddBrands />
         <Paper sx={styleBrands.paper}>
            <TableContainer sx={styleBrands.tableContainer}>
               <Table stickyHeader aria-label="sticky table">
                  <TableHead sx={styleBrands.tableHead}>
                     <TableRow>
                        <TableCell>Логотип бренда</TableCell>
                        <TableCell>Название бренда</TableCell>
                        <TableCell></TableCell>
                        <TableCell></TableCell>
                     </TableRow>
                  </TableHead>
                  <TableBody>
                     <BrandsItems />
                  </TableBody>
               </Table>
            </TableContainer>
         </Paper>
      </Box>
   );
};

export default BrandsPage;
