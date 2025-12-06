import { makeStyles } from "@mui/styles";

const useStyles = makeStyles({
   logo: {
      width: "114px",
      height: "61px",
   },
   icon: {
      width: "24px",
      height: "24px",
   },
   navLinkActive: {
      border: "1px solid #BD68CA",
      background: "#C06ECC",
      color: "#ffffff",
      borderRadius: "8px",
      display: "flex",
      "& *": {
         color: "#ffffff",
      },
      "& svg": {
         fill: "#ffffff",
      },
   },
});

export default useStyles;

export const styleSidebar = {
   box: {
      width: "100%",
      height: "100%",
      display: "flex",
      gap: "24px",
   } as const,
   list: {
      padding: "22px 16px 65.5px 16px",
   } as const,
   listItem: {
      textDecoration: "none",
      color: "#121212",
      padding: 0,
   } as const,
   listItemButton: {
      display: "flex",
   } as const,
   listItemIcon: {
      marginRight: "16px",
      width: "24px",
      height: "24px",
      minWidth: "0",
   } as const,
   listItemText: {
      fontFamily: "Inter",
      fontWeight: "500",
      span: {
         fontFamily: "Inter",
         fontWeight: "500",
      },
   } as const,
   drawerHeader: {
      display: "flex",
      justifyContent: "space-between",
      position: "unset",
      alignItems: "center",
      backgroundColor: "#F8F8FA",
      marginTop: "49.5px",
   } as const,
   drawer: {
      marginLeft: {
         xs: "24px",
         sm: "48px",
         md: "96px",
         lg: "96px",
         xl: "96px",
      },
      display: {
         xs: "none",
         sm: "block",
         md: "block",
         lg: "block",
         xl: "block",
      },
   } as const,
   drawerMobile: {
      marginLeft: {
         xs: "24px",
         sm: "48px",
         md: "96px",
         lg: "96px",
         xl: "96px",
      },
      display: {
         xs: "block",
         sm: "none",
         md: "none",
         lg: "none",
         xl: "none",
      },
   } as const,
   appBar: {
      boxShadow: "none",
      position: "unset",
      margin: 0,
      backgroundColor: "#F8F8FA",
      width: "100%",
      height: "88px",
   } as const,
   toolbar: {
      height: "88px",
      display: "flex",
      justifyContent: "space-between",
      flexDirection: "row-reverse",
      padding: { xs: "0", sm: "0", md: "0", lg: "0", xl: "0" },
   } as const,
   main: {
      backgroundColor: "#FFFFFF",
      borderRadius: "24px 24px 0 0",
      width: "100%",
      height: "100%",
      margin: 0,
      display: "flex",
      justifyContent: "center",
      overflow: "hidden",
   } as const,
   container: {
      margin: "0",
      marginRight: {
         xs: "24px",
         sm: "48px",
         md: "96px",
         lg: "96px",
         xl: "96px",
      },
      maxWidth: { xs: "100%", sm: "100%", md: "100%" },
      padding: { xs: "0", sm: "0", md: "0", lg: "0", xl: "0" },
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
   } as const,
   headerContainer: {
      display: "flex",
      justifyContent: "end",
      alignItems: "center",
      gap: "16px",
      padding: { xs: "0", sm: "0", md: "0" },
      margin: 0,
   } as const,
   menuIcon: {
      color: "#121212",
      display: { xs: "block", sm: "none", md: "none", lg: "none", xl: "none" },
   } as const,
   iconButton: {
      display: { xs: "block", sm: "none", md: "none", lg: "none", xl: "none" },
   } as const,
   button: {
      backgroundColor: "#EBECEF",
      padding: "12px",
      borderRadius: "0%",
   } as const,
   textButton: {
      fontFamily: "Inter",
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: "20px",
      letterSpacing: "0%",
      verticalAlign: "middle",
      color: "#434652",
   } as const,
};
