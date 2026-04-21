import { MongoClient } from "mongodb";

export async function getMongoLocal() {
  const client = new MongoClient("mongodb://127.0.0.1:27017");

  try {
    await client.connect();

    const db = client.db("europe");
    const doc = await db.collection("italy").findOne();

    console.log("Document found:", doc);

    return doc;
  } finally {
    await client.close();
  }
}