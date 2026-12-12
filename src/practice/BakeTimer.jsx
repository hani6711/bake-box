
import { useState, useEffect } from "react";

function BakeTimer() {

  // Task 1: States
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [running, setRunning] = useState(false);

  // Convert seconds into minutes and seconds
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  // Add 0 before seconds if less than 10
  const time = `${minutes}:${String(seconds).padStart(2, "0")}`;

  // Effect 1: Start and stop the interval
  useEffect(() => {

    if (running === false) {
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft(s => s - 1);
    }, 1000);

    // Cleanup: stop the interval
    return () => {
      clearInterval(timer);
    };

  }, [running]);

  // Effect 2: Check if timer reaches zero
  useEffect(() => {

    if (secondsLeft === 0) {
      setRunning(false);
    }

  }, [secondsLeft]);

  // Reset function
  function handleReset() {
    setRunning(false);
    setSecondsLeft(10);
  }

  // Add 10 seconds
  function addTenSeconds() {
    setSecondsLeft(s => s + 10);
  }

  return (
    <div>
      <h1>Oven Timer</h1>

      <h2>{time}</h2>

      {secondsLeft === 0 && (
        <h3>Ding! Your bake is ready.</h3>
      )}

      <button
        onClick={() => setRunning(!running)}
        disabled={secondsLeft === 0}
      >
        {running ? "Pause" : "Start"}
      </button>

      <button onClick={handleReset}>
        Reset
      </button>

      <button onClick={addTenSeconds}>
        +10 s
      </button>

    </div>
  );
}

export default BakeTimer;
