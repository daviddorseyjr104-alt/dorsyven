// Minimal stand-ins for the Resend and FormSubmit APIs used by the e2e tests.
// POST /emails (Resend) and POST /ajax/:target (FormSubmit) record the request;
// GET /_sent returns everything recorded. A FormSubmit target starting with
// "inactive" answers like a form that has not been activated yet.
import { createServer } from "node:http";
const PORT = Number(process.env.DELIVERY_MOCK_PORT ?? 3299);
const sent = [];
createServer((req, res) => {
  if (req.method === "GET" && req.url === "/_sent") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify(sent));
  }
  if (req.method === "GET") { res.writeHead(200); return res.end("ok"); }
  if (req.method === "POST" && req.url?.startsWith("/ajax/")) {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const target = decodeURIComponent(req.url.slice("/ajax/".length));
      res.writeHead(200, { "content-type": "application/json" });
      if (target.startsWith("inactive")) return res.end(JSON.stringify({ success: "false", message: "This form needs Activation. We've sent you an email containing an 'Activate Form' link." }));
      sent.push({ service: "formsubmit", target, headers: { origin: req.headers.origin, referer: req.headers.referer }, body: JSON.parse(body) });
      res.end(JSON.stringify({ success: "true", message: "The form was submitted successfully." }));
    });
    return;
  }
  if (req.method === "POST" && req.url === "/emails") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      if (req.headers.authorization !== "Bearer re_test_mock") { res.writeHead(401); return res.end('{"name":"validation_error"}'); }
      const id = `mock_${sent.length + 1}`;
      sent.push({ service: "resend", id, idempotencyKey: req.headers["idempotency-key"], body: JSON.parse(body) });
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ id }));
    });
    return;
  }
  res.writeHead(404); res.end();
}).listen(PORT, "127.0.0.1", () => console.log(`delivery mock on ${PORT}`));
