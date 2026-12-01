// Supabase Edge Function example. Configure OPENAI_API_KEY as a server secret.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const { message, context } = await req.json();
  const key = Deno.env.get("OPENAI_API_KEY");
  if (!key) return Response.json({ error: "AI provider is not configured" }, { status: 503 });
  const upstream = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      input: `Jsi bezpečný a věcný fitness asistent GymApp. Nepředstírej lékařskou diagnózu. Kontext uživatele: ${JSON.stringify(context ?? {})}\nDotaz: ${message}`
    })
  });
  const data = await upstream.json();
  return Response.json({ data }, { status: upstream.status });
});