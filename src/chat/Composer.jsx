import { useState } from "react";

export default function Composer({ onSend, disabled }) {
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="composer">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask about accounts or transactions..."
        onKeyDown={(e) => e.key === "Enter" && send()}
      />
      <button disabled={disabled} onClick={send}>
        Send
      </button>
    </div>
  );
}
