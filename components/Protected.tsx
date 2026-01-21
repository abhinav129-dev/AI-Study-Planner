"use client";

import { useAuth } from "./AuthProvider";
import { redirect } from "next/navigation";

interface User {
  id: string;
  email: string;
  name?: string;
}

export default function Protected({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth() as { user: User | null; loading: boolean };

  if (loading) return null;
  if (!user) redirect("/login");

  return children;
}
