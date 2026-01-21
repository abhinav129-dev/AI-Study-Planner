import { groq } from "@ai-sdk/groq";
import { generateText } from "ai";

export async function POST(req) {
  try {
    const { messages } = await req.json();

    const systemPrompt = `
You are an AI Study Planner Agent.

Your role:
- Understand the user's career or study goal
- Ask clarifying questions if needed
- Generate structured, realistic study plans
- Break plans week-wise and day-wise
- Include revision days and milestones
- Keep suggestions beginner-friendly and practical
`;

    const result = await generateText({
      model: groq("llama-3.1-8b-instant"),
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
    });

    return Response.json({
      role: "assistant",
      content: result.text,
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Groq AI generation failed" },
      { status: 500 }
    );
  }
}
