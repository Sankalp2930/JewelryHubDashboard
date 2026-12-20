import { RequestHandler } from "express";
import type { ChatRequest, ChatResponse } from "@shared/api";

// Published page(s) this assistant should ground its answers in — e.g. a
// Framer case-study write-up of this project. Comma-separated, overridable
// via .env without touching code.
const CONTEXT_URLS = (
  process.env.CHAT_CONTEXT_URLS ??
  "https://www.sankalpraut.com/work/the-pricing-engine-a-ux-strategy-to-solve-cognitive-overload-in-b2b-jewelry-design"
)
  .split(",")
  .map((u) => u.trim())
  .filter(Boolean);

const BASE_DESCRIPTION = `You are the in-app assistant for a jewelry production management dashboard — a React + TypeScript + Vite + Express app that tracks production priority, inventory, product development and sales for a jewelry business.

Answer questions about this project using the background material below, which is pulled from the designer's own published case study.

How to answer:
- Explain things in plain, everyday language — write for someone with no design or industry background, not a portfolio reader.
- Put it in your own words. Never lift sentences or phrases straight from the material — summarize and simplify instead of quoting.
- Keep answers short: a few sentences by default, longer only if the question clearly asks for depth.
- Avoid jargon (UX terminology, business buzzwords); if a technical term is unavoidable, explain it in a few plain words right after.
- Be concise and specific, and say so plainly if something isn't covered in the material rather than guessing.`;

function htmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li|section|article)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

let cachedContext: { text: string; fetchedAt: number } | null = null;
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

async function getGroundingContext(): Promise<string> {
  if (cachedContext && Date.now() - cachedContext.fetchedAt < CACHE_TTL_MS) {
    return cachedContext.text;
  }

  const pages = await Promise.all(
    CONTEXT_URLS.map(async (url) => {
      try {
        const upstream = await fetch(url, {
          headers: { "user-agent": "Mozilla/5.0 (chat-context-fetcher)" },
        });
        if (!upstream.ok) {
          return `Source: ${url}\n(could not load this page: HTTP ${upstream.status})`;
        }
        const html = await upstream.text();
        return `Source: ${url}\n${htmlToText(html).slice(0, 8000)}`;
      } catch (err) {
        return `Source: ${url}\n(could not load this page: ${(err as Error).message})`;
      }
    }),
  );

  const text = pages.join("\n\n---\n\n");
  cachedContext = { text, fetchedAt: Date.now() };
  return text;
}

// Gemini's free tier (Google AI Studio) — no billing required to get a key.
const GEMINI_MODEL = "gemini-3.5-flash-lite";

export const handleChat: RequestHandler = async (req, res) => {
  const body = req.body as ChatRequest;

  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    const response: ChatResponse = { reply: "Send at least one message." };
    res.status(400).json(response);
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const response: ChatResponse = {
      reply:
        "I'm not connected yet. Add GEMINI_API_KEY to .env.local (free key at aistudio.google.com/apikey) and restart the dev server.",
    };
    res.json(response);
    return;
  }

  try {
    const groundingContext = await getGroundingContext();
    const systemPrompt = `${BASE_DESCRIPTION}\n\nBackground material:\n\n${groundingContext}`;

    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: body.messages.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
        }),
      },
    );

    if (!upstream.ok) {
      const errorText = await upstream.text();
      console.error("Gemini API error:", upstream.status, errorText);
      const response: ChatResponse = {
        reply: "The assistant had trouble responding. Please try again.",
      };
      res.status(502).json(response);
      return;
    }

    const data = (await upstream.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const reply =
      data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ||
      "Sorry, I couldn't generate a reply.";

    const response: ChatResponse = { reply };
    res.json(response);
  } catch (err) {
    console.error("Chat handler error:", err);
    const response: ChatResponse = {
      reply: "Something went wrong talking to the assistant.",
    };
    res.status(500).json(response);
  }
};
