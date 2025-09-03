import React, { useState } from "react";

export default function Bai4() {
  const [input, setInput] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };
  return (
    <div
      style={{
        backgroundColor: "#f9f9f9",
        width: "500px",
        height: "fit-content",
        borderRadius: "8px",
        boxShadow: " rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
      }}
    >
      <form action="">
        <h3>{input}</h3>
        <input
          onChange={handleChange}
          style={{ margin: "50px", padding: "10px", width: "80%" }}
          placeholder="Nhập vào đây"
        />
      </form>
    </div>
  );
}
