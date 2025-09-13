import { createContext } from "react";

export const buttonColors = {
  primary: "primary",
  warning: "warning",
  success: "success",
};

export const ButtonColorContext = createContext({
  color: buttonColors.primary,
  changeColor: (color) => {},
});
