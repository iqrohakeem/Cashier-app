import React from "react";
import style from "./reguler-button.module.css";

function RegulerButton({text, onClick}) {
  return (
    <button onClick={onClick} className={style.regulerButton}>
      {text}
    </button>
  );
}

export default RegulerButton;
