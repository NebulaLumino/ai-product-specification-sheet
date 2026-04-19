import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing OPENAI_API_KEY environment variable");
  return new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });
}

export async function POST(req: NextRequest) {
  try {
    const { productName, category, features, technicalSpecs, useCases, pricingTiers, comparisons } = await req.json();

    const prompt = `You are an expert product marketing writer. Generate a professional product specification sheet for ${productName} (${category}).

**Product:** ${productName}
**Category:** ${category}
**Key Features:** ${features}
**Technical Specifications:** ${technicalSpecs}
**Use Cases:** ${useCases}
**Pricing Tiers:** ${pricingTiers}
**Competitive Positioning:** ${comparisons}

Generate a spec sheet with these sections:

1. **Product Overview** — 2-3 sentence overview of what ${productName} is and who it's for
2. **Key Features Matrix** — Feature list in a table format with checkmarks, organized by category
3. **Technical Specifications** — Detailed specs in a clean table (API, security, integrations, performance, etc.)
4. **Use Case Examples** — 3-4 specific use cases with measurable outcomes
5. **Pricing Overview** — Tier breakdown in a clear format
6. **Competitive Positioning** — How ${productName} compares to alternatives (strengths vs. alternatives)

Format as a professional B2B product sheet — clean, scannable, credible.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert product marketing writer with deep B2B SaaS experience." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const result = completion.choices[0]?.message?.content || "No content generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
