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

  const result = await client.query("DELETE FROM testers WHERE status = $1", ["complete"]);
  console.log(`Removed ${result.rowCount} tester(s) with status = complete`);
}

main()
  .catch(console.error)
  .finally(() => client.end());