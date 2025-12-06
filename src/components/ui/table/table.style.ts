export const styleTable = {
   paper: {
      width: "100%",
      boxShadow: "none",
      thead: {
         fontFamily: "Inter",
         color: "#737680",
         padding: 0,
         "& *": {
            fontFamily: "Inter",
            color: "#737680",
         },
         tr: {
            th: { padding: "11px 8px" },
         },
      },
      tbody: {
         "& *": {
            fontFamily: "Inter",
            color: "#434652",
            fontSize: "14px",
            lineHeight: "20px",
            fontWeight: 400,
            td: {
               padding: "21px 8px",
            },
         },
      },
   } as const,
   tableHead: {
      background: "#F8F8FA",
      borderTop: "1px",
      borderStyle: "solid",
      borderColor: "#EBECEF",
   } as const,
   boxTypography: {
      width: "100%",
      display: "flex",
      justifyContent: "flex-end",
      p: {
         color: "#000000",
         fontFamily: "Inter",
         fontWeight: 400,
         fontSize: "14px",
         lineHeight: "20px",
         paddingTop: "24px",
      },
   } as const,
};
