import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  const handleAdd = () => {
    const newCount = count + 1;
    setCount(newCount);
  };

  const counterStyle = {
    marginBottom: '40px',
    border: '2px solid tomato',
    padding: '30px',
  };
  return (
    <div style={counterStyle}>
      <h3>Count: {count} </h3>
      <button className="btn" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}
