import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { onboardingSchema } from "@/lib/validators/auth";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const parsed = onboardingSchema.safeParse(body);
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

    const {
      businessName,
      businessType,
      island,
      importFrequency,
      primaryGoods,
      taxId,
      address,
      phone,
    } = parsed.data;

    // Try database operation; fall back to mock if DB is unavailable
    try {
      if (!process.env.DATABASE_URL) {
        throw new Error("No DATABASE_URL configured");
      }

      const { db } = await import("@/lib/db");

      const userId = (session.user as { id: string }).id;

      // Upsert: create or update the business record
      const business = await db.business.upsert({
        where: { userId },
        create: {
          userId,
          businessName,
          businessType: businessType as
            | "RETAILER"
            | "WHOLESALER"
            | "RESTAURANT"
            | "HOTEL"
            | "CONSTRUCTION"
            | "MANUFACTURER"
            | "SERVICE_PROVIDER"
            | "OTHER",
          island,
          importFrequency: importFrequency as
            | "WEEKLY"
            | "BIWEEKLY"
            | "MONTHLY"
            | "QUARTERLY"
            | "OCCASIONALLY",
          primaryGoods,
          ...(taxId && { taxId }),
          ...(address && { address }),
          ...(phone && { phone }),
        },
        update: {
          businessName,
          businessType: businessType as
            | "RETAILER"
            | "WHOLESALER"
            | "RESTAURANT"
            | "HOTEL"
            | "CONSTRUCTION"
            | "MANUFACTURER"
            | "SERVICE_PROVIDER"
            | "OTHER",
          island,
          importFrequency: importFrequency as
            | "WEEKLY"
            | "BIWEEKLY"
            | "MONTHLY"
            | "QUARTERLY"
            | "OCCASIONALLY",
          primaryGoods,
          ...(taxId !== undefined && { taxId }),
          ...(address !== undefined && { address }),
          ...(phone !== undefined && { phone }),
        },
      });

      // Mark user as onboarded
      await db.user.update({
        where: { id: userId },
        data: { onboardingDone: true },
      });

      return NextResponse.json(business);
    } catch (dbError) {
      // If database is not available, return mock success
      const isConnectionError =
        dbError instanceof Error &&
        (dbError.message.includes("No DATABASE_URL") ||
          dbError.message.includes("Can't reach database") ||
          dbError.message.includes("Connection refused") ||
          dbError.message.includes("ECONNREFUSED") ||
          dbError.message.includes("P1001") ||
          dbError.message.includes("P1002"));

      if (isConnectionError) {
        return NextResponse.json({
          id: "demo-business-id",
          userId: (session.user as { id: string }).id,
          businessName,
          businessType,
          island,
          importFrequency,
          primaryGoods,
        });
      }

      throw dbError;
    }
  } catch (error) {
    console.error("Onboarding error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
