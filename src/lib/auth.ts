import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const demoUsers = [
  {
    id: "admin-01",
    name: "Thuy Dam Admin",
    email: "admin@dienmaythuydam.vn",
    password: "Demo@123",
    role: "admin",
  },
  {
    id: "staff-01",
    name: "Tu van vien Thuy Dam",
    email: "sales@dienmaythuydam.vn",
    password: "Demo@123",
    role: "staff",
  },
];

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET ?? "dien-may-thuy-dam-dev-secret",
  pages: { signIn: "/dang-nhap" },
  providers: [
    Credentials({
      name: "Dang nhap demo",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mat khau", type: "password" },
      },
      authorize: async (credentials) => {
        const result = loginSchema.safeParse(credentials);

        if (!result.success) {
          return null;
        }

        const user = demoUsers.find(
          (item) =>
            item.email === result.data.email && item.password === result.data.password,
        );

        if (!user) {
          return null;
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string | undefined;
      }
      return session;
    },
  },
};
