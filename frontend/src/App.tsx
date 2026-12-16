import { useEffect, useState } from "react";

function App() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setSecondsLeft((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  function handleReset() {
  setIsRunning(false);
  setSecondsLeft(25 * 60);
  }

  return (
    <main>
      <h1>FocusFlow</h1>
      <h2>
        {minutes}:{String(seconds).padStart(2, "0")}
      </h2>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Pause" : "Start"}
      </button>
      <button onClick={handleReset}>Reset</button>
    </main>
  );
}

export default App;