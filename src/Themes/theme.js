import { createTheme } from "@mui/material/styles";

export const themes = createTheme({
  bgColor: {
    main: "#0F4C75",
    color2: "rgb(63, 114, 175)",
    hover: "rgb(63, 114, 175,0.8)",
    hover2: "rgb(63, 114, 175,0.2)",
    button: "rgb(63, 114, 175,0.2)",
    header: "rgb(63, 114, 175,0.3)",
    light: "#d7e5f4",
  },
  login: {
    main: "#0F4C75",
    hover: "#0F4C75",
    focus: "#FFFFFF", 
  },

  bottomColor: {
    color2: "#3F72AF 1px solid",
  },
});
