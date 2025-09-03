import { useEffect } from "react";

export default function Bai3() {
  useEffect(() => {
    console.log("Components được re-render lần đầu!");
  }, []);
  return <div>Hello</div>;
}
