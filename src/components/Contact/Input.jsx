import React, { useState } from "react";

export default function Input({ type, id, label }) {
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="d-flex flex-column align-items-start my-3">
      <label
        htmlFor={id}
        className={`${inputValue === "" ? "moveLabel" : ""} transition-label`}
      >
        {label}:
      </label>
      <input
        id={id}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={label}
        type={type}
        className=" border-0 border-bottom py-3 w-100"
      />
    </div>
  );
}
