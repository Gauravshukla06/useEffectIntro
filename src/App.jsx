import { useState } from "react";
import "./App.css";
import Counter from "./Counter";

function App() {
  const [exist, setExist] = useState(0);

  const handleToggle = () => {
    setExist(!exist);
  };

  return (
    <>
      <div>
        <button onClick={handleToggle}>Toggle</button>
        {exist ? (
          <div>
            <Counter />
          </div>
        ) : (
          <div>
            <h1>Counter not found</h1>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
