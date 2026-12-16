const http = require("node:http");

const port = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "UP", platform: "Heroku", ticket: "GPWP-141" }));
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>Hola Mundo - Heroku (GPWP-141)</title>
    <style>
      body { font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; background: #0f172a; color: #f8fafc; }
      main { background: #1e293b; padding: 2rem 2.5rem; border-radius: 12px; border: 1px solid #334155; text-align: center; }
      h1 { margin: 0 0 0.5rem; color: #a78bfa; }
      p { margin: 0.25rem 0; color: #cbd5e1; }
    </style>
  </head>
  <body>
    <main>
      <h1>¡Hola Mundo desde Heroku!</h1>
      <p><strong>Tarea:</strong> GPWP-141 — Investigación y Despliegue PaaS</p>
      <p><strong>Responsable:</strong> Jhostin Molina</p>
    </main>
  </body>
</html>`);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});
