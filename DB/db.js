import pg from "pg";

const client = new pg.Client({
  host: "localhost",
  port: 5432,
  user: "me",
  password: "pass",
  database: "me",
});

async function main() {
  await client.connect();
  console.log("Connected");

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

  console.log("Table 'testers' is ready");
}

main()
  .catch(console.error)
  .finally(() => client.end());