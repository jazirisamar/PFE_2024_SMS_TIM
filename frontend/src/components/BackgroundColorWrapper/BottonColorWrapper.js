import React, { useState } from "react";
import { ButtonColorContext, buttonColors } from "contexts/ButtonColorContext";

export default function ButtonColorWrapper(props) { 
  const [color, setColor] = useState(buttonColors.primary); 

  function changeColor(color) {
    setColor(color);
  }

  return (
    <ButtonColorContext.Provider
      value={{ color: color, changeColor: changeColor }}
    >
      {props.children}
    </ButtonColorContext.Provider>
  );
}
