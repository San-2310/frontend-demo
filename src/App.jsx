import { useEffect, useState } from "react";
import ChatWindow from "./chat/ChatWindow";
import Composer from "./chat/Composer";
import useSSO from "./hooks/useSso";
import Layout from "./layout/Layout";
import { endSession, getSession, streamChat } from "./services/api";

export default function App() {
  const { loading, isAuth } = useSSO();

  const [active, setActive] = useState("chat");
  const [messages, setMessages] = useState([]);
  const [working, setWorking] = useState(false);

  useEffect(() => {
    if (!isAuth) return;

    (async () => {
      const j = await getSession();
      setMessages([
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: j.greeting,
        },
      ]);
    })();
  }, [isAuth]);

  const send = async (text) => {
    if (!text.trim() || working) return;

    setWorking(true);

    let temp = "";
    const tempId = crypto.randomUUID();

    setMessages((m) => [
      ...m,
      { id: crypto.randomUUID(), role: "user", content: text },
      { id: tempId, role: "assistant", content: "", streaming: true },
    ]);

    try {
      await streamChat(text, (event, data) => {
        if (event === "token") {
          temp += data.token;

          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === tempId ? { ...msg, content: temp } : msg,
            ),
          );
        }

        if (event === "status") {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === tempId ? { ...msg, content: data.message } : msg,
            ),
          );
        }

        if (event === "final") {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === tempId
                ? { ...msg, content: data.assistant.content, streaming: false }
                : msg,
            ),
          );
          setWorking(false);
        }

        if (event === "error") {
          setMessages((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              role: "assistant",
              content: data.error || "Server error",
            },
          ]);
          setWorking(false);
        }
      });
    } catch {
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "Connection failed",
        },
      ]);
      setWorking(false);
    }
  };

  if (loading) return <div className="center">Authenticating...</div>;
  // if (!isAuth) return <div className="center">Access Denied</div>;

  return (
    <Layout
      active={active}
      setActive={setActive}
      onNew={() => location.reload()}
      onEnd={endSession}
    >
      {active === "chat" && (
        <>
          <ChatWindow messages={messages} />
          <Composer onSend={send} disabled={working} />
        </>
      )}

      {active === "home" && (
        <div className="home">
          <h2>Welcome</h2>
          <p>
            This use case will enable users to use conversational AI to
            interpret queries in natural language. Users can ask questions about
            balances, transactions, timelines, anamolies or summaries and the
            system will instantly respond with accurate insights.
          </p>
        </div>
      )}
    </Layout>
  );
}
