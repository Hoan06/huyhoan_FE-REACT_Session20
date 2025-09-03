import { useReducer } from "react";

type StateType = {
  count: number;
};

type ActionType = { type: "increment" } | { type: "decrement" };

const reducer = (state: StateType, action: ActionType): StateType => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
};

export default function Bai7() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Count: {state.count}</h2>
      <button onClick={() => dispatch({ type: "increment" })}>Tăng</button>
      <button
        onClick={() => dispatch({ type: "decrement" })}
        style={{ marginLeft: "10px" }}
      >
        Giảm
      </button>
    </div>
  );
}
