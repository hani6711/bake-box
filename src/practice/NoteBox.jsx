
import { useState, useEffect } from "react";

function NoteBox() {

  // Two states
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  // Auto-save effect
  useEffect(() => {

    // If note is empty, clear status
    if (text === "") {
      setStatus("");
      return;
    }

    // User is typing
    setStatus("Typing...");

    // Save after 1 second
    const timer = setTimeout(() => {
      setStatus("Saved ✓");
    }, 1000);

    // Cleanup: cancel previous timeout
    return () => {
      clearTimeout(timer);
    };

  }, [text]);

  return (
    <div>
      <h1>Auto-Save Note</h1>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your note here..."
        rows="6"
        cols="40"
      />

      <p>{text.length} characters</p>

      <h3>{status}</h3>

    </div>
  );
}

export default NoteBox;
