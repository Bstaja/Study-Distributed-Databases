import express from "express";
import cors from "cors";
import axios from "axios";
import fs from "fs/promises";
import { parseStringPromise } from "xml2js";

import { getMongoCloud } from "./db/mongoCloud.js";
import { getMongoLocal } from "./db/mongoLocal.js";
import { getMysql } from "./db/mysql.js";

const app = express();
app.use(cors());

app.get("/data", async (req, res) => {
  const results = await Promise.allSettled([
    getMongoCloud(),
    getXmlApi(),
    getJsonApi(),
    getFromFile(),
    getMysql(),
    getMongoLocal()
  ]);

  const successful = results
    .filter(r => r.status === "fulfilled")
    .map(r => r.value);

  const normalized = successful
    .map(item => Array.isArray(item) ? item : [item])
    .flat();

  const errors = results
    .filter(r => r.status === "rejected")
    .map(r => r.reason?.message || "Unknown error");

  res.json({
    data: normalized,
    errors
  });
});


async function getXmlApi() {
  const { data } = await axios.get(
    "https://dataapi-i6q5.onrender.com/?recordtype=xml"
  );
  const parsed = await parseStringPromise(data);
  console.log(parsed.rand);
  return parsed.rand;
}

async function getJsonApi() {
  const { data } = await axios.get(
    "https://dataapi-i6q5.onrender.com/?recordtype=json"
  );
  console.log(data.tari);
  return data.tari;
}

async function getFromFile() {
  const text = await fs.readFile("./data/uk.txt", "utf-8");
  const [tara, capitala, populatie] = text.split(",");
  return { tara, capitala, populatie };
}

app.listen(3000, () =>
  console.log("Server online: http://localhost:3000")
);
