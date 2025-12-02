import { useState } from "react";

function Count() {
  const [count, setCount] = useState(0); // use const not let
  const [name,setName]=useState("Ganesh");

  return (
    <div>
      <h1>App - {count} - {name}</h1>
      <button onClick={() => setCount(count + 1)}>Update Count</button>
      <button onClick={()=>setName("Shiva")}>Change name</button>
    </div>
  );
}
export default Count;
