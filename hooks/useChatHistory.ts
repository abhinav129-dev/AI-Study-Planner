"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/components/AuthProvider";

/* 1️⃣ Define a type for history rows */
type ChatHistory = {
  id: string;
  user_id: string;
  prompt: string;
  response: string;
  created_at: string;
};

export function useChatHistory() {
  /* 2️⃣ Properly type user */
  const { user } = useAuth() as { user: { id: string } | null };

  /* 3️⃣ Typed state */
  const [history, setHistory] = useState<ChatHistory[]>([]);

  useEffect(() => {
    if (!user?.id) return;

    const fetchHistory = async () => {
      const { data, error } = await supabase
        .from("chat_history")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setHistory(data);
      }
    };

    fetchHistory();
  }, [user?.id]); // ✅ safe dependency

  return history;
}
