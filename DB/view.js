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

  const result = await client.query("SELECT * FROM users");
  console.log(result.rows);
}

main()
  .catch(console.error)
  .finally(() => client.end());