import "dotenv/config";
import { MongoClient } from "mongodb";

const client = new MongoClient(
  `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.7djuifb.mongodb.net/`
);

await client.connect();
const db = client.db("hireloopdb");
const collections = await db.listCollections().toArray();
console.log(
  "collections:",
  collections.map((c) => c.name).join(", ")
);
const apps = await db.collection("applications").find({}).limit(10).toArray();
console.log("applications count:", await db.collection("applications").countDocuments());
console.log(JSON.stringify(apps, null, 2));
await client.close();
