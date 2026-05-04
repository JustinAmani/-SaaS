import { NextRequest, NextResponse } from "next/server";
import { generateAnalysis, type CheckResult } from "@/lib/recommendations";

export async function POST(request: NextRequest) {
  try {
    const { domain, results, locale = "fr" } = (await request.json()) as {
      domain?: string;
      results?: CheckResult[];
      locale?: string;
    };

    if (!domain || !results) {
      return NextResponse.json({ error: "Missing domain or results" }, { status: 400 });
    }

    const analysis = generateAnalysis(domain, results, locale);
    return NextResponse.json({ analysis });
  } catch {
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
