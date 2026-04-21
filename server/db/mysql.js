import mysql from "mysql2/promise";

export async function getMysql() {
  const conn = await mysql.createConnection({
    host: "localhost",
    user: "mydatabase",
    password: "password123",
    database: "europe"
  });

  const [rows] = await conn.execute(
    "SELECT tara, capitala, populatie FROM france LIMIT 1"
  );

  await conn.end();
  return rows[0];
}
