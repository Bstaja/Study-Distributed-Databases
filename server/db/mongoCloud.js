import { MongoClient } from "mongodb";

const uri =
  "mongodb://bdmd:BdmdPass@ac-6ennbe9-shard-00-00.isjs6f6.mongodb.net:27017,ac-6ennbe9-shard-00-01.isjs6f6.mongodb.net:27017,ac-6ennbe9-shard-00-02.isjs6f6.mongodb.net:27017/?replicaSet=atlas-pn7yxi-shard-0&ssl=true&authSource=admin";

export async function getMongoCloud() {
  const client = new MongoClient(uri);
  await client.connect();

  const db = client.db("bdmd");
  const doc = await db.collection("students").findOne();

  await client.close();

  return {
    tara: doc.tara,
    capitala: doc.capitala,
    populatie: doc.populatie
  };
}
