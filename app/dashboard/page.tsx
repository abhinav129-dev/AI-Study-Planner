import Protected from "@/components/Protected";
import ChatHistory from "@/components/ChatHistory";

export default function Dashboard() {
  return (
    <Protected>
      <ChatHistory />
    </Protected>
  );
}
