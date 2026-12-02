import pg from "pg";
import { randomUUID } from "node:crypto";

const client = new pg.Client({
  host: "localhost",
  port: 5432,
  user: "me",
  password: "pass",
  database: "me",
});

const firstNames = ["Ada", "Grace", "Linus", "Alan", "Margaret", "Dennis", "Barbara", "Ken", "Hedy", "Tim"];
const lastNames = ["Lovelace", "Hopper", "Torvalds", "Turing", "Hamilton", "Ritchie", "Liskov", "Thompson", "Lamarr", "Berners-Lee"];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

async function main() {
  await client.connect();

  await client.query(`
    CREATE TABLE IF NOT EXISTS testers (
      id UUID PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      score INTEGER NOT NULL,
      status TEXT NOT NULL
    )
  `);

  for (let i = 0; i < 10; i++) {
    const id = randomUUID();
    await client.query(
      `INSERT INTO testers (id, email, first_name, last_name, score, status)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        id,
        `${id}@example.com`,
        pick(firstNames),
        pick(lastNames),
        Math.floor(Math.random() * 101), // 0 to 100
        "ready",
      ]
    );
  }

  const result = await client.query("SELECT * FROM testers");
  console.table(result.rows);
}

main()
  .catch(console.error)
  .finally(() => client.end());