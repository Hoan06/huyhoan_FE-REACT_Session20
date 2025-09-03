import { useReducer, ChangeEvent } from "react";

type StateType = {
  name: string;
  email: string;
};

type ActionType =
  | { type: "SET_NAME"; payload: string }
  | { type: "SET_EMAIL"; payload: string };

const initialState: StateType = {
  name: "",
  email: "",
};

const reducer = (state: StateType, action: ActionType): StateType => {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    default:
      return state;
  }
};

export default function UserForm() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "20px auto",
        padding: 20,
        border: "1px solid #ddd",
        borderRadius: 10,
      }}
    >
      <h2>User Information Form</h2>

      <div style={{ marginBottom: 10 }}>
        <label>Tên:</label>
        <input
          type="text"
          value={state.name}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            dispatch({ type: "SET_NAME", payload: e.target.value })
          }
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>Email:</label>
        <input
          type="email"
          value={state.email}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            dispatch({ type: "SET_EMAIL", payload: e.target.value })
          }
        />
      </div>

      <div
        style={{
          marginTop: 20,
          background: "#f5f5f5",
          padding: 10,
          borderRadius: 6,
        }}
      >
        <h4>Thông tin người dùng:</h4>
        <p>Tên: {state.name || "(Chưa nhập)"}</p>
        <p>Email: {state.email || "(Chưa nhập)"}</p>
      </div>
    </div>
  );
}
