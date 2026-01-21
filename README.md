# AI Study Planner 🎓🤖

An AI-powered personalized study planner that helps students plan, track, and reflect on their learning using intelligent chat, history tracking, and secure authentication.

---

🔗 **Live Demo:** https://ai-study-planner1-tau.vercel.app/

---


## 🚀 Features

- 🔐 Secure authentication using Supabase (Google OAuth)
- 🧠 AI-powered chat for personalized study guidance
- 🕒 Automatic chat history tracking per user
- 📊 Personalized dashboard
- ⚡ Built with Next.js App Router + Turbopack
- 🔒 User data isolation with Supabase Row Level Security (RLS)

---

## 🛠️ Tech Stack

**Frontend**
- Next.js (App Router)
- TypeScript
- React
- Tailwind CSS (if used)

**Backend / Services**
- Supabase (Auth + Database)
- API Routes (`/app/api/chat`)

---

## 📂 Project Structure

```txt
app/
 ├── login/           # Login page
 ├── dashboard/       # Protected dashboard
 ├── api/chat/        # AI chat API
 ├── layout.tsx       # Root layout with AuthProvider
 └── page.tsx         # Landing page

components/
 ├── AuthProvider.tsx
 ├── Protected.tsx
 └── ChatHistory.tsx

hooks/
 └── useChatHistory.ts

lib/
 └── supabase.ts
