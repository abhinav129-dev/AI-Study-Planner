"use client";

import { useChatHistory } from "@/hooks/useChatHistory";

export default function ChatHistory() {
  const history = useChatHistory();

  return (
    <div>
      {history.map((h) => (
        <p key={h.id}>{h.prompt}</p>
      ))}
    </div>
  );
}
