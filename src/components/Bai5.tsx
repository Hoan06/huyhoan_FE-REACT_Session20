import { useEffect, useState } from "react";

export default function Bai5() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, []);
  return (
    <div>
      <p>Giá trị bộ đếm : {count}</p>
    </div>
  );
}
