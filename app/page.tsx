"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkLinkify from "remark-linkify";

import Container from "../components/Container";
import Sidebar from "../components/Sidebar";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type Tab = "planner" | "resources" | "history" | "settings";

/* ---------- LINK EXTRACTOR ---------- */
function extractLinks(text: string): string[] {
  const regex =
    /(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9-]+\.[a-zA-Z]{2,}[^\s]*)/g;
  return text.match(regex) || [];
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("planner");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [resources, setResources] = useState<string[]>([]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      const data = await res.json();
      const aiText = data.content;

      // Add AI message
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: aiText },
      ]);

      // Extract and store resources
      const extracted = extractLinks(aiText);
      setResources((prev) => {
        const merged = new Set([...prev, ...extracted]);
        return Array.from(merged);
      });
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
        },
      ]);
    }

    setLoading(false);
  }

  return (
    <Container>
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4">
        {/* SIDEBAR */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* MAIN CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center"
        >
          {/* HEADER */}
          <h1
            className="text-3xl font-extrabold text-center mb-1 text-black"
            style={{ fontFamily: "Times New Roman, serif" }}
          >
            AI Study Planner
          </h1>

          <p className="text-center text-gray-600 mb-4">
            Your personal AI-powered learning roadmap
          </p>

          {/* ================= PLANNER TAB ================= */}
          {activeTab === "planner" && (
            <>
              <div className="mb-2 text-xs text-gray-500">
                Planner / Conversation
              </div>

              <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6 h-[65vh] overflow-y-auto border border-gray-200">
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`mb-4 flex ${
                      m.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`px-5 py-3 rounded-2xl max-w-[70%] md:max-w-[65%] text-sm leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-blue-600 text-white rounded-br-none shadow-md"
                          : "bg-gray-100 text-gray-900 rounded-bl-none"
                      }`}
                    >
                      {m.role === "assistant" ? (
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm, remarkLinkify]}
                          components={{
                            a: ({ href, ...props }) => (
                              <a
                                {...props}
                                href={
                                  href?.startsWith("http")
                                    ? href
                                    : `https://${href}`
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 underline break-all"
                              />
                            ),
                          }}
                        >
                          {m.content}
                        </ReactMarkdown>
                      ) : (
                        m.content
                      )}
                    </div>
                  </motion.div>
                ))}

                {loading && (
                  <p className="text-sm text-gray-500 italic">
                    AI is thinking…
                  </p>
                )}

                <div ref={bottomRef} />
              </div>

              {/* INPUT */}
              <form
                onSubmit={onSubmit}
                className="w-full max-w-3xl mt-4 flex items-center gap-3 bg-white rounded-xl p-3 shadow border"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Describe your study goal..."
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 text-black"
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg"
                >
                  Send
                </button>
              </form>
            </>
          )}

          {/* ================= RESOURCES TAB ================= */}
          {activeTab === "resources" && (
            <div className="w-full max-w-3xl bg-white rounded-xl p-6 shadow">
              <h2 className="text-xl font-semibold mb-4">📚 Resources</h2>

              {resources.length === 0 ? (
                <p className="text-gray-600">
                  No resources extracted yet. Ask the AI for study links.
                </p>
              ) : (
                <ul className="space-y-3">
                  {resources.map((link, i) => (
                    <li key={i}>
                      <a
                        href={
                          link.startsWith("http")
                            ? link
                            : `https://${link}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-3 rounded-lg border hover:bg-gray-50 text-blue-600 underline break-all"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* ================= HISTORY TAB ================= */}
          {activeTab === "history" && (
            <div className="w-full max-w-3xl bg-white rounded-xl p-6 shadow">
              <h2 className="text-xl font-semibold mb-2">🕘 History</h2>
              <p className="text-gray-600">
                Conversation history will appear here.
              </p>
            </div>
          )}

          {/* ================= SETTINGS TAB ================= */}
          {activeTab === "settings" && (
            <div className="w-full max-w-3xl bg-white rounded-xl p-6 shadow">
              <h2 className="text-xl font-semibold mb-2">⚙️ Settings</h2>
              <p className="text-gray-600">
                Login and preferences coming soon.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </Container>
  );
}
