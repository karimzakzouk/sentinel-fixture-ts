import http from "node:http";
import { calculateTotal } from "./src/cart.mjs";

let requestsTotal = 0;
const port = Number(process.env.PORT || 8083);

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${port}`);
  if (url.pathname === "/healthz") {
    res.writeHead(200);
    res.end("ok\n");
    return;
  }
  if (url.pathname === "/stats") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ requests_total: requestsTotal }) + "\n");
    return;
  }
  if (url.pathname === "/total") {
    requestsTotal += 1;
    const sku = url.searchParams.get("sku") || "SKU-1";
    try {
      const total = calculateTotal([{ sku, qty: 2 }]);
      res.writeHead(200);
      res.end(`total=${total}\n`);
    } catch (err) {
      console.error(`ERROR: unhandled exception in cart.calculateTotal: ${err.stack}`);
      res.writeHead(500);
      res.end(`error: ${err.message}\n`);
    }
    return;
  }
  res.writeHead(404);
  res.end("not found\n");
});

server.listen(port, () => {
  console.log(`sentinel-fixture-ts listening on :${port}`);
});
