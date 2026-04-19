import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getLangInstruction } from "@/lib/ai-lang";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { domain, results, locale = "fr" } = await request.json();

    if (!domain || !results) {
      return NextResponse.json({ error: "Missing domain or results" }, { status: 400 });
    }

    const langInstruction = getLangInstruction(locale);

    const checksText = results
      .map((r: { key: string; status: string; detail: string }) =>
        `- ${r.key}: ${r.status.toUpperCase()} — ${r.detail}`
      )
      .join("\n");

    const prompt = `Tu es un expert en cybersécurité. Analyse les résultats de sécurité suivants pour le domaine "${domain}" et fournis:
1. Une évaluation synthétique du niveau de sécurité
2. Les 2-3 points critiques à corriger en priorité
3. Des recommandations concrètes et actionnables

Résultats:
${checksText}

${langInstruction}. Réponse en 3-4 paragraphes maximum, ton professionnel mais accessible.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";

    return NextResponse.json({ analysis: text });
  } catch (error) {
    console.error("AI analysis error:", error);
    return NextResponse.json({ error: "AI analysis failed" }, { status: 500 });
  }
}
