import { makeStyles } from "@mui/styles";

const useStyles = makeStyles({
   p: {
      display: "flex",
      alignItems: "center",
   },
   spanText: {
      fontFamily: "Inter",
   },
   spanActive: {
      border: "1px solid #D8DAE0",
      borderRadius: "4px",
      padding: "6px 10px",
      fontFamily: "Inter",
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: "20px",
      textAlign: "center",
      margin: "0 6px",
      width: "28px",
   },
   spanDisabled: {
      color: "#BCBFCC",
   },
   span: {
      fontFamily: "Inter",
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: "20px",
      textAlign: "center",
      margin: "0 6px",
   },
});

export default useStyles;

export const styleSeminars = {
   boxMain: {
      width: "100%",
      padding: "24px",
   } as const,
   boxContainer: {
      display: "flex",
      flexDirection: "column",
      gap: "24px",
   } as const,
   boxInput: { display: "flex", justifyContent: "end" } as const,
   paper: {
      p: "9px",
      display: "flex",
      alignItems: "center",
      width: 320,
      boxShadow: "none",
      border: "1px solid #D0D3DA",
      button: {
         p: 0,
      },
      div: {
         input: {
            p: 0,
         },
      },
   } as const,
   inputBase: {
      ml: 1,
      flex: 1,
      fontSize: "14px",
      lineHeight: "20px",
   } as const,
   boxWrapperTabsAndPagination: {
      display: "flex",
      justifyContent: "space-between",
   } as const,
   tabs: {
      width: "345px",
      padding: "0",
      button: {
         fontSize: "16px",
         p: 0,
         textTransform: "none",
         fontWeight: 400,
         fontFamily: "Inter",
         "&.css-16iolqj-MuiButtonBase-root-MuiTab-root.Mui-selected": {
            color: "#37393D",
            fontWeight: 400,
         },
      },
   } as const,
   tablePagination: {
      div: {
         div: {
            border: "1px solid #D0D3DA",
            borderRadius: "4px",
            button: {
               border: "1px solid #D0D3DA",
               borderRadius: "0",
            },
         },
         p: {
            fontFamily: "Inter",
         },
         "&MuiTablePagination-selectLabel": {
            color: "#37393D",
            fontWeight: 400,
            fontSize: "14px",
            fontFamily: "Inter",
         },
      },
   } as const,
   myButton: {
      width: "100%",
   } as const,
};
