import { useState } from "react";
function App() {
  const [count, setCount] = useState<number>(0);

 const increment=()=>{
  setCount(count+1);
 };
 return(
  <div>
    <h1>React + TypeScript Example-2500030774-Ramalakshmi.S`                                </h1>
    <h2>Count:{count}</h2>
    <button onClick={increment}>Increment</button>
  </div>
 );
}
export default App;