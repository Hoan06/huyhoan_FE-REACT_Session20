import React, { useRef, useState } from "react";

export default function Bai2() {
  const [inputName, setName] = useState("");
  const [inputEmail, setEmail] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (nameRef.current && emailRef.current) {
      setName(nameRef.current.value);
      setEmail(emailRef.current.value);
    }
  };
  return (
    <div
      style={{
        padding: "10px",
        backgroundColor: "#f0f0f0",
        borderRadius: "8px",
        height: "fit-content",
      }}
    >
      <form style={{ display: "flex", flexDirection: "column" }} action="">
        <h3 style={{ display: "flex" }}>Thông tin người dùng</h3>
        <input
          style={{ padding: "10px", marginBottom: "10px" }}
          type="text"
          placeholder="Nhập tên"
          ref={nameRef}
        />
        <input
          style={{ padding: "10px" }}
          type="email"
          placeholder="Nhập email"
          ref={emailRef}
        />
      </form>
      <div
        style={{
          display: "flex",
          marginTop: "20px",
        }}
      >
        <button
          style={{ backgroundColor: "#4caf50", color: "white" }}
          type="submit"
          onClick={handleClick}
        >
          Gửi
        </button>
      </div>
      {(inputName || inputEmail) && (
        <div
          style={{
            backgroundColor: "#e7f7e7",
            marginTop: "10px",
            height: "fit-content",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #d0d0d0",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "flex-start",
          }}
        >
          <p>Tên : {inputName}</p>
          <p>Email : {inputEmail}</p>
        </div>
      )}
    </div>
  );
}
