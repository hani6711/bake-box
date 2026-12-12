
import { useState, useEffect } from "react";

function TabTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count === 0) {
      document.title = "Bake Box";
    } else {
      document.title = `Bake Box (${count})`;
    }

    console.log("title updated");
  }, [count]);

  return (
    <div>
      <h1>Tab Title Counter</h1>

      <h2>In your cart: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Add to cart
      </button>

      <button onClick={() => setCount(0)}>
        Clear
      </button>
    </div>
  );
}

export default TabTitle;
