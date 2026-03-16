import { NextResponse } from "next/server";
import { tradeCalculationSchema } from "@/lib/validators/trade";
import { calculateLandedCost } from "@/lib/trade/calculator";
import type { TradeCalculationInput } from "@/types/trade";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const parsed = tradeCalculationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        },
        { status: 400 }
      );
    }

    const input: TradeCalculationInput = parsed.data;

    try {
      const result = calculateLandedCost(input);
      return NextResponse.json(result);
    } catch (calcError) {
      const message =
        calcError instanceof Error
          ? calcError.message
          : "An unexpected calculation error occurred";
      return NextResponse.json(
        { error: "Calculation failed", message },
        { status: 500 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }
}
