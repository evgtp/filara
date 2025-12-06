import { makeStyles } from "@mui/styles";

const useStyles = makeStyles({
   imageItem: {
      width: "111px",
      height: "111px",
   },
});

export default useStyles;

export const styleBrands = {
   paper: {
      width: "100%",
      overflow: "hidden",
      border: "none",
      boxShadow: "none",
   } as const,
   box: {
      position: "absolute",
      top: 16,
      left: 16,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.4)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 1,
      width: "111px",
      height: "111px",
   } as const,
   boxForm: {
      display: "flex",
      justifyContent: "space-between",
      padding: "24px",
      gap: "8px",
   } as const,
   tableContainer: {
      padding: "0 24px",
      maxHeight: 800,
      scrollbarWidth: "none",
   } as const,
   tableCell: {
      fontFamily: "Inter",
      color: "#100F11",
   } as const,
   tableCellPreviews: {
      position: "relative",
      width: 120,
   } as const,
   tableHead: {
      borderWidth: "1px, 0px, 1px, 0px",
      borderColor: "#EBECEF",
      tr: {
         th: {
            background: "#F8F8FA",
         },
      },
   } as const,
   inputText: {
      width: "314px",
      height: "40px",
      color: "#737680",
      textTransform: "none",
      fontFamily: "Inter",
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: "20px",
      letterSpacing: "0px",
      verticalAlign: "middle",
   } as const,
};
