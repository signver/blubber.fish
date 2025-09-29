import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const dbClient = new MongoClient(process.env.MONGO_DB_URI!);

export default mongodbAdapter(dbClient.db(process.env.USERS_DB!), {
  client: dbClient,
});
