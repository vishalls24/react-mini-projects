import React, { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="counter-card">
        <h2>Counter</h2>
        <h1 className="count">{count}</h1>
        <button className="btn" onClick={() => setCount(count + 1)}>
          Increment
        </button>
      </div>
    </div>
  );
};

export default App;
