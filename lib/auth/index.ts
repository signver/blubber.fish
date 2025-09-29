import { toNextJsHandler } from "better-auth/next-js";
import client from "./client";

export default toNextJsHandler(client);

export const {
  api: { getSession, listUserAccounts, signOut },
} = client;
