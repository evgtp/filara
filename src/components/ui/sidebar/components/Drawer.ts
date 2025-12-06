import MuiDrawer from "@mui/material/Drawer";
import { styled, type Theme, type CSSObject } from "@mui/material/styles";

const drawerWidth = 217;

const openedMixin = (theme: Theme): CSSObject => ({
   width: drawerWidth,
   border: "none",
   backgroundColor: "#F8F8FA",
   position: "unset",
   margin: 0,
   overflow: "hidden",
   transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
   }),
   overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
   position: "unset",
   backgroundColor: "#F8F8FA",
   border: "none",
   transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
   }),
   overflowX: "hidden",
   width: `calc(${theme.spacing(7)} + 1px)`,
   [theme.breakpoints.up("xs")]: {
      width: `calc(${theme.spacing(8)} + 25px)`,
   },
});

export const Drawer = styled(MuiDrawer, {
   shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
   width: drawerWidth,
   flexShrink: 0,
   whiteSpace: "nowrap",
   boxSizing: "border-box",
   variants: [
      {
         props: ({ open }) => open,
         style: {
            ...openedMixin(theme),
            "& .MuiDrawer-paper": openedMixin(theme),
         },
      },
      {
         props: ({ open }) => !open,
         style: {
            ...closedMixin(theme),
            "& .MuiDrawer-paper": closedMixin(theme),
         },
      },
   ],
}));
