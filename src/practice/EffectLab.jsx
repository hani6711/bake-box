
import { useState, useEffect } from "react";

function EffectLab() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  // A: Runs after every render
  useEffect(() => {
    console.log("A: After every render");
  });

  // B: Runs only once
  useEffect(() => {
    console.log("B: Once");
  }, []);

  // C: Runs when count changes
  useEffect(() => {
    console.log("C: count is", count);
  }, [count]);

  return (
    <div>
      <h2>Effect Warm-up</h2>

      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>
        +1
      </button>

      <br /><br />

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />

      <p>Name: {name}</p>
    </div>
  );
}

export default EffectLab;
