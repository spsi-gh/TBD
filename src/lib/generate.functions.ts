import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const InputSchema = z.object({
  prompt: z.string().trim().min(3).max(500),
});

export const generateTshirt = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      return { image: null as string | null, error: "AI is not configured." };
    }

    const fullPrompt = `Professional product photography of a single high-quality t-shirt laid flat on a clean neutral studio background, soft shadows, centered composition, the t-shirt has this design printed on the chest: ${data.prompt}. Crisp print, photorealistic fabric texture, no people, no mannequin, no extra props.`;

    try {
      const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash-image",
          messages: [{ role: "user", content: fullPrompt }],
          modalities: ["image", "text"],
        }),
      });

      if (!res.ok) {
        if (res.status === 429) return { image: null, error: "Rate limit reached. Try again in a moment." };
        if (res.status === 402) return { image: null, error: "AI credits exhausted. Add credits in Settings → Workspace → Usage." };
        const t = await res.text();
        console.error("AI gateway error", res.status, t);
        return { image: null, error: "The AI couldn't generate this design. Try a different prompt." };
      }

      const json = await res.json();
      const url: string | undefined = json?.choices?.[0]?.message?.images?.[0]?.image_url?.url;
      if (!url) return { image: null, error: "No image returned. Try again." };
      return { image: url, error: null };
    } catch (e) {
      console.error("generateTshirt failed", e);
      return { image: null, error: "Something went wrong. Try again." };
    }
  });
