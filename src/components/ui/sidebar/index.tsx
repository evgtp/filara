import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { useState, type FC, type SVGProps } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Logo from "/image/auth_page/Logo.svg";
import useStyles, { styleSidebar } from "./sidebar.styles";
import { Container, Typography } from "@mui/material";
import React from "react";
import { Drawer } from "./components/Drawer";
import { DrawerHeader } from "./components/DrawerHeader";
import { AppBar } from "./components/AppBar";
import Logout from "./components/Logout";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearUser } from "@/store/authSlice";
import { EmailContext } from "@/EmailContext/Index";

interface Props {
   routePath: string[];
   textPrimary: string[];
   linkIcons: Array<React.ComponentType<SVGProps<SVGSVGElement>>>;
}

const MySideBar: FC<Props> = (props) => {
   const { routePath, textPrimary, linkIcons } = props;

   const theme = useTheme();

   const classes = useStyles();
   const [open, setOpen] = useState(false);
   const [mobileOpen, setMobileOpen] = useState(true);
   const [isClosing, setIsClosing] = useState(false);
   const userEmail = useAppSelector((state) => state.auth.user?.email);
   const dispatch = useAppDispatch();
   const navigate = useNavigate();

   const handleDrawerOpen = () => {
      setOpen(true);
      if (!isClosing) {
         setMobileOpen(!open);
      }
   };

   const handleLogout = () => {
      navigate("/", { replace: true });
      dispatch(clearUser());
   };

   const handleDrawerClose = () => {
      setOpen(false);
      setMobileOpen(true);
      setIsClosing(true);
   };

   const handleDrawerTransitionEnd = () => {
      setIsClosing(false);
   };

   const drawer = (
      <List sx={styleSidebar.list}>
         {routePath.map((path, index) => {
            const IconComp = linkIcons[index];
            const label = textPrimary[index];

            return (
               <NavLink
                  to={path}
                  key={index}
                  className={({ isActive }) =>
                     isActive ? classes.navLinkActive : undefined
                  }
               >
                  <ListItem sx={styleSidebar.listItem}>
                     <ListItemButton sx={styleSidebar.listItemButton}>
                        <ListItemIcon sx={styleSidebar.listItemIcon}>
                           <IconComp />
                        </ListItemIcon>
                        <ListItemText sx={styleSidebar.listItemText}>
                           {!open ? undefined : label}
                        </ListItemText>
                     </ListItemButton>
                  </ListItem>
               </NavLink>
            );
         })}
      </List>
   );
   const drawerDesktop = (
      <List sx={styleSidebar.list}>
         {routePath.map((path, index) => {
            const IconComp = linkIcons[index];
            const label = textPrimary[index];

            return (
               <NavLink
                  to={path}
                  key={index}
                  className={({ isActive }) =>
                     isActive ? classes.navLinkActive : undefined
                  }
               >
                  <ListItem sx={styleSidebar.listItem}>
                     <ListItemButton sx={styleSidebar.listItemButton}>
                        <ListItemIcon sx={styleSidebar.listItemIcon}>
                           <IconComp />
                        </ListItemIcon>
                        <ListItemText sx={styleSidebar.listItemText}>
                           {!mobileOpen ? undefined : label}
                        </ListItemText>
                     </ListItemButton>
                  </ListItem>
               </NavLink>
            );
         })}
      </List>
   );

   return (
      <Box sx={styleSidebar.box}>
         <Drawer variant="permanent" open={mobileOpen} sx={styleSidebar.drawer}>
            <DrawerHeader sx={styleSidebar.drawerHeader}>
               <img src={Logo} className={classes.logo} alt="logo" />
               <IconButton
                  sx={styleSidebar.iconButton}
                  onClick={handleDrawerClose}
               >
                  {theme.direction === "rtl" ? (
                     <ChevronRightIcon />
                  ) : (
                     <ChevronLeftIcon />
                  )}
               </IconButton>
            </DrawerHeader>
            {drawerDesktop}
         </Drawer>
         <Drawer
            variant="permanent"
            open={open}
            sx={styleSidebar.drawerMobile}
            onTransitionEnd={handleDrawerTransitionEnd}
            onClose={handleDrawerClose}
         >
            <DrawerHeader sx={styleSidebar.drawerHeader}>
               <img src={Logo} className={classes.logo} alt="logo" />
               <IconButton
                  sx={styleSidebar.iconButton}
                  onClick={handleDrawerClose}
               >
                  {theme.direction === "rtl" ? (
                     <ChevronRightIcon />
                  ) : (
                     <ChevronLeftIcon />
                  )}
               </IconButton>
            </DrawerHeader>
            {drawer}
         </Drawer>
         <Container sx={styleSidebar.container}>
            <AppBar open={open} sx={styleSidebar.appBar}>
               <Toolbar sx={styleSidebar.toolbar}>
                  <Container sx={styleSidebar.headerContainer}>
                     <Typography sx={styleSidebar.textButton}>
                        {userEmail}
                     </Typography>
                     <IconButton
                        sx={styleSidebar.button}
                        onClick={handleLogout}
                     >
                        <Logout />
                     </IconButton>
                  </Container>
                  <IconButton
                     color="inherit"
                     aria-label="open drawer"
                     onClick={handleDrawerOpen}
                     edge="start"
                     sx={{
                        ...styleSidebar.iconButton,
                        ...(open && { display: "none" }),
                     }}
                  >
                     <MenuIcon sx={styleSidebar.menuIcon} />
                  </IconButton>
               </Toolbar>
            </AppBar>
            <Box component="main" sx={styleSidebar.main}>
               <Outlet />
            </Box>
         </Container>
      </Box>
   );
};

export default MySideBar;
