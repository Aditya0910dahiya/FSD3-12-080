import React, { useState } from "react";

const MyButton = () => {
  const [count, setCount] = useState(100);

  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  return (
    <div>
      <p>Click on the buttons</p>

      <h2>Button clicked: {count}</h2>

      <button onClick={handleDecrement}>-</button>

      <button onClick={handleIncrement}>+</button>
    </div>
  );
};

export default MyButton;
