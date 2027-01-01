const test = require("node:test");
const assert = require("node:assert/strict");
const { handler } = require("../netlify/functions/chat");

test("Groq interpreta seguimientos y usa la guía local si se agota la cuota", async t => {
  const env = { ...process.env };
  t.after(() => { process.env = env; });
  delete process.env.CHAT_MODE;
  process.env.GROQ_API_KEY = "test-secret";
  const calls = [];
  t.mock.method(global, "fetch", async (url, options) => {
    calls.push({ url, options });
    if (calls.length > 1) return new Response(null, { status: 429 });
    return Response.json({ choices: [{ finish_reason: "stop", message: { content: "Es indefinido según la cláusula sexta." } }] });
  });
  const request = {
    service: "auto", message: "¿Y la duración?",
    history: [{ role: "user", content: "¿Puedes revisar mi contrato?" }],
    document: { name: "contrato.pdf", text: "Contrato individual de trabajo. SEXTO: Duración indefinida.", fileBase64: "archivo-privado" }
  };
  const ask = async () => JSON.parse((await handler({ httpMethod: "POST", body: JSON.stringify(request) })).body);
  const first = await ask();
  assert.equal(first.provider, "groq");
  assert.equal(calls[0].url, "https://api.groq.com/openai/v1/chat/completions");
  assert.equal(calls[0].options.headers.Authorization, "Bearer test-secret");
  const payload = JSON.parse(calls[0].options.body);
  assert.match(payload.messages[0].content, /Chile/);
  assert.equal(payload.messages[1].content, request.history[0].content);
  assert.match(payload.messages.at(-1).content, /Duración indefinida/);
  assert.doesNotMatch(calls[0].options.body, /archivo-privado/);
  assert.equal((await ask()).provider, "local-guide");
  assert.equal(calls.length, 2);
  assert.doesNotMatch((await handler({ httpMethod: "GET" })).body, /test-secret/);
});
