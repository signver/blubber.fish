import type { BetterAuthOptions } from "better-auth";
import database from "./database";

export default {
  database,
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    },
  },
} satisfies BetterAuthOptions;
