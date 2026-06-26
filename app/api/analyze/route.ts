import { NextRequest, NextResponse } from "next/server";
import { BAKED_REPORT } from "@/lib/baked-report";
import { runLiveAnalysis } from "@/lib/analysis";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const brand: string =
      typeof body?.brand === "string" && body.brand.trim()
        ? body.brand.trim()
        : "Lumière Skincare";

    const hasKey = Boolean(process.env.ANTHROPIC_API_KEY);

    if (!hasKey) {
      // Demo mode: return pre-baked report immediately
      return NextResponse.json({
        report: BAKED_REPORT,
        mode: "demo",
        brand,
      });
    }

    // Live mode: run the real Haiku → Sonnet pipeline
    const report = await runLiveAnalysis(brand);

    return NextResponse.json({
      report,
      mode: "live",
      brand,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[ad-scout/analyze]", message);
    // Graceful fallback: return baked report even on live-mode errors
    return NextResponse.json({
      report: BAKED_REPORT,
      mode: "demo",
      brand: "Lumière Skincare",
      error: message,
    });
  }
}
