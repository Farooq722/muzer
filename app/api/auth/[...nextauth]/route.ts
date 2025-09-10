import GoogleProvider from "next-auth/providers/google";
import NextAuth from "next-auth";
import { prismaClient } from "@/app/lib/db";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  callbacks: {
    async signIn(params) {
      try {
        await prismaClient.user.create({
          data: {
            email: params.user.email ?? "",
            provider: "GOOGLE",
          }
        })
      } catch (error) {
        console.error("Error creating user: ", error);
      }
      return true;
    }
  }
});

export { handler as GET, handler as POST };
