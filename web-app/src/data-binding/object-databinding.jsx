import { useState } from "react";

export function ObjectBinding() {
  const [obj, setObj] = useState({
    name: "kk",
    course: "ui",
  });
  return (
    <>
      <div>
        <h1>name:{obj.name}</h1>
      </div>
    </>
  );
}
