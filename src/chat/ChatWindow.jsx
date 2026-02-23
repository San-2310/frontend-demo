import { useEffect, useRef } from "react";
import Message from "./Message";

export default function ChatWindow({ messages = [] }) {
  const ref = useRef();

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chatWindow">
      {messages.map((m) => (
        <Message key={m.id} m={m} />
      ))}

      {messages.at(-1)?.streaming && !messages.at(-1)?.content && (
        <div className="msg bot">
          <div className="bubble aiLoader">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      <div ref={ref} />
    </div>
  );
}
