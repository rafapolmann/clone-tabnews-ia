import { once } from "node:events";
import { createServer } from "node:http";
import next from "next";
import { afterAll, beforeAll, expect, test } from "vitest";
import database from "../infra/database.js";

const app = next({ dev: false });
const server = createServer(app.getRequestHandler());
let baseUrl;

beforeAll(async () => {
  await app.prepare();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

afterAll(async () => {
  if (server.listening) {
    server.close();
    server.closeAllConnections();
    await once(server, "close");
  }
  await app.close();
  await database.end();
});

test("a home retorna 200 e mostra Em construção", async () => {
  const response = await fetch(baseUrl, { redirect: "manual" });
  expect(response.status).toBe(200);
  expect(await response.text()).toContain("<h1>Em construção</h1>");
}, 15000);

test("um endereço inexistente retorna 404", async () => {
  const response = await fetch(`${baseUrl}/pagina-inexistente`, {
    redirect: "manual",
  });
  expect(response.status).toBe(404);
});

test("GET /api/v1/status retorna a hora atual e as métricas do PostgreSQL", async () => {
  const client = await database.connect();
  try {
    const startedAt = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`, {
      redirect: "manual",
    });
    expect(response.status).toBe(200);
    const { updated_at, dependencies } = await response.json();
    const timestamp = Date.parse(updated_at);
    expect(timestamp).toBeGreaterThanOrEqual(startedAt);
    expect(timestamp).toBeLessThanOrEqual(Date.now());
    expect(updated_at).toBe(new Date(timestamp).toISOString());

    const version = await client.query("SHOW server_version");
    const maximum = await client.query("SHOW max_connections");
    const connections = await client.query(`
      SELECT count(*)::int AS total FROM pg_stat_activity
      WHERE datname = current_database() AND backend_type = 'client backend'
    `);
    expect(dependencies.database).toEqual({
      version: version.rows[0].server_version.split(" ")[0],
      max_connections: Number(maximum.rows[0].max_connections),
      opened_connections: connections.rows[0].total,
    });
    expect(dependencies.database.opened_connections).toBeGreaterThanOrEqual(2);
  } finally {
    client.release();
  }
});

test("valida o CI com um teste sem asserção", async () => {
  await fetch(`${baseUrl}/api/v1/status`);
});
