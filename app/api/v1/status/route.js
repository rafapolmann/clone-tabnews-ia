import database from "../../../../infra/database";

export async function GET() {
  const { rows } = await database.query(`
    SELECT
      split_part(current_setting('server_version'), ' ', 1) AS version,
      current_setting('max_connections')::int AS max_connections,
      numbackends AS opened_connections
    FROM pg_stat_database
    WHERE datname = current_database()
  `);

  return Response.json(
    {
      updated_at: new Date().toISOString(),
      dependencies: { database: rows[0] },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
