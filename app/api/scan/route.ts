import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { domain } = await request.json();

    if (!domain) {
      return NextResponse.json({ error: "Domain required" }, { status: 400 });
    }

    const cleanDomain = domain.replace(/^https?:\/\//, "").replace(/\/.*$/, "");

    // Simulate security checks
    const checks = [
      {
        key: "ssl",
        status: Math.random() > 0.2 ? "ok" : "warn",
        detail: "TLS 1.3 — Valid certificate",
      },
      {
        key: "hsts",
        status: Math.random() > 0.3 ? "ok" : "warn",
        detail: "max-age=31536000; includeSubDomains",
      },
      {
        key: "csp",
        status: Math.random() > 0.5 ? "ok" : "warn",
        detail: "Content-Security-Policy header present",
      },
      {
        key: "spf",
        status: Math.random() > 0.2 ? "ok" : "warn",
        detail: "v=spf1 include:_spf.google.com ~all",
      },
      {
        key: "xframe",
        status: Math.random() > 0.2 ? "ok" : "fail",
        detail: "X-Frame-Options: SAMEORIGIN",
      },
      {
        key: "ports",
        status: Math.random() > 0.6 ? "ok" : "warn",
        detail: "Standard ports only (80, 443)",
      },
      {
        key: "cookies",
        status: Math.random() > 0.3 ? "ok" : "warn",
        detail: "Secure; HttpOnly; SameSite=Strict",
      },
    ];

    const okCount = checks.filter((c) => c.status === "ok").length;
    const score = Math.round((okCount / checks.length) * 100);

    return NextResponse.json({
      domain: cleanDomain,
      score,
      checks,
      scannedAt: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json({ error: "Scan failed" }, { status: 500 });
  }
}
