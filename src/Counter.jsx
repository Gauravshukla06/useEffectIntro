import React, { use, useEffect, useState } from "react";
import "./counter.css";
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Counter has been Mounted");

    return function(){
      console.log("Counter has been Unmounted");
      
    }
  }, []);

  useEffect(() => {
    console.log("counter is increased", count);
  }, [count]);

  const handlerCount = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={handlerCount}>ADD</button>
    </div>
  );
}

export default Counter;
