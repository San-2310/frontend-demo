export async function getSession() {
  const r = await fetch("/api/session", { credentials: "include" });
  return r.json();
}

export async function endSession() {
  await fetch("/api/session/end", {
    method: "POST",
    credentials: "include",
  });
}

export async function streamChat(message, onEvent) {
  const resp = await fetch("/api/chat/stream", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });

  if (!resp.ok) throw new Error(await resp.text());

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();

  let buf = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buf += decoder.decode(value, { stream: true });
    const parts = buf.split("\n\n");

    for (let i = 0; i < parts.length - 1; i++) {
      const line = parts[i];
      const [eventLine, dataLine] = line.split("\n");

      const event = eventLine.replace("event:", "").trim();
      const data = JSON.parse(dataLine.replace("data:", ""));

      onEvent(event, data);
    }
    buf = parts.at(-1);
  }
}
