import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

/**
 * NextAuth configuration for Caygo
 *
 * When DATABASE_URL is configured, uses Prisma user lookup + bcrypt verification.
 * Without a database (or on connection error), falls back to demo mode.
 */
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        // Try real database auth if DATABASE_URL is configured
        if (process.env.DATABASE_URL) {
          try {
            const { db } = await import("@/lib/db");
            const { compare } = await import("bcryptjs");

            const user = await db.user.findUnique({
              where: { email: credentials.email },
            });

            if (!user?.hashedPassword) {
              // User not found or no password set — reject login
              return null;
            }

            const valid = await compare(
              credentials.password,
              user.hashedPassword
            );
            if (!valid) return null;

            return {
              id: user.id,
              name: user.name,
              email: user.email,
              image: user.image,
            };
          } catch (error) {
            // Database connection error — fall through to demo mode
            console.warn(
              "Database unavailable, falling back to demo auth:",
              error instanceof Error ? error.message : error
            );
          }
        }

        // Demo fallback: accept any credentials when DB is not available
        return {
          id: "demo-user-id",
          name: credentials.email.split("@")[0],
          email: credentials.email,
          image: null,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
    newUser: "/onboarding",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id: string }).id = token.id as string;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET ?? "caygo-dev-secret-change-in-production",
};
