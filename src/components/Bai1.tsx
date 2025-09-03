import React, { useState } from "react";

export default function Bai1() {
  const [input, setInput] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };
  return (
    <div
      style={{
        backgroundColor: "#f9f9f9",
        width: "500px",
        height: "200px",
        borderRadius: "8px",
      }}
    >
      <form action="">
        <input
          style={{ marginTop: "50px", padding: "10px", width: "300px" }}
          onChange={handleChange}
          type="Nhập vào đây"
        />
      </form>
      <p style={{ color: "red" }}>
        {input.length > 5 ? "Chuỗi nhập vào dài hơn 5 ký tự!" : ""}
      </p>
    </div>
  );
}
