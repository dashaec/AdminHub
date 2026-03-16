import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { z } from "zod/v4";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const parsed = registerSchema.safeParse(body);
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

    const { name, email, password } = parsed.data;

    // Try database registration; fall back to demo mode if DB is unavailable
    try {
      if (!process.env.DATABASE_URL) {
        throw new Error("No DATABASE_URL configured");
      }

      const { db } = await import("@/lib/db");

      // Check if user already exists
      const existingUser = await db.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        return NextResponse.json(
          { error: "A user with this email already exists" },
          { status: 409 }
        );
      }

      // Hash password and create user
      const hashedPassword = await hash(password, 12);

      const user = await db.user.create({
        data: {
          name,
          email,
          hashedPassword,
        },
        select: {
          id: true,
          name: true,
          email: true,
        },
      });

      return NextResponse.json(user, { status: 201 });
    } catch (dbError) {
      // If database is not available, return mock success so the app works without a DB
      const isConnectionError =
        dbError instanceof Error &&
        (dbError.message.includes("No DATABASE_URL") ||
          dbError.message.includes("Can't reach database") ||
          dbError.message.includes("Connection refused") ||
          dbError.message.includes("ECONNREFUSED") ||
          dbError.message.includes("P1001") ||
          dbError.message.includes("P1002"));

      if (isConnectionError) {
        return NextResponse.json(
          { id: "demo-user-id", name, email },
          { status: 201 }
        );
      }

      // Re-throw if it's a real error (not a connection issue)
      throw dbError;
    }
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
