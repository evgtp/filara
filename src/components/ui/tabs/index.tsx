import { Box, Tabs, Tab } from "@mui/material";
import type { FC } from "react";

interface Props {
   value: string;
   onChange: (event: React.SyntheticEvent, newValue: string) => void;
}

const MyTabs: FC<Props> = ({ value, onChange }) => {
   return (
      <Box>
         <Tabs
            value={value}
            onChange={onChange}
            textColor="secondary"
            indicatorColor="secondary"
            aria-label="seminars tabs"
         >
            <Tab value="upcoming" label="Будущие" />
            <Tab value="history" label="История" />
            <Tab value="application" label="Заявки на семинар" />
         </Tabs>
      </Box>
   );
};

export default MyTabs;
