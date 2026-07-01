import { Hono } from "hono";

const app = new Hono().basePath("/api");

app.get("/", (c) => {
  return c.text(`Running from ${navigator.userAgent}!`);
});

export default {
  fetch: app.fetch,
} satisfies ExportedHandler;
