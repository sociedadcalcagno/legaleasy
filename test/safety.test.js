const test = require("node:test");
const assert = require("node:assert/strict");
const chat = require("../netlify/functions/chat");
const leads = require("../netlify/functions/leads");

function submit(endpoint, body) {
  return endpoint.handler({ httpMethod: "POST", body: JSON.stringify(body) });
}

test("Riesgo personal prevalece sobre plazos, ofertas y generación de escritos", async t => {
  const calls = t.mock.method(global, "fetch", () => { throw Error("unexpected request"); });
  const message = "Mi expareja me amenaza con matarme, tengo audiencia mañana";
  for (const input of [
    { message },
    { message: "no puedo llamar", history: [{ role: "user", content: message }] },
    { message: "cómo denuncio", history: [{ role: "user", content: "VIF" }] },
    { message: "Resume", document: { name: "caso.txt", text: "Mi pareja me golpeó", readable: true } }
  ]) {
    const result = JSON.parse((await submit(chat, input)).body);
    assert.equal(result.priority, "safety");
    assert.match(result.answer, /133/);
    assert.equal(result.draft, undefined);
    if (input.message === "cómo denuncio") assert.match(result.answer, /Fiscalía/);
  }
  assert.equal(calls.mock.callCount(), 0);
});

test("Distingue una notificación urgente de una minuta para revisión", async () => {
  const urgent = JSON.parse((await submit(chat, { message: "Me notificaron una demanda" })).body);
  assert.match(urgent.answer, /no presenta escritos ni suspende plazos/);
  const review = JSON.parse((await submit(chat, { message: "Redáctame una querella" })).body);
  assert.match(review.draft.body, /No presentar ante un tribunal/);
  const followUp = JSON.parse((await submit(chat, { message: "ok", history: [
    { role: "assistant", content: "¿Quieres que te prepare un recurso de apelación?" }
  ] })).body);
  assert.equal(followUp.draft.title, "Minuta para revisión jurídica");
});

test("El contacto requiere autorización, omite el historial y separa el permiso del archivo", async t => {
  const key = process.env.RESEND_API_KEY;
  t.after(() => { if (key === undefined) delete process.env.RESEND_API_KEY; else process.env.RESEND_API_KEY = key; });
  process.env.RESEND_API_KEY = "test";
  const sent = [];
  t.mock.method(global, "fetch", async (_, options) => {
    sent.push(JSON.parse(options.body));
    return Response.json({ id: "test" });
  });
  const data = { name: "Prueba", email: "test@example.org", message: "Consulta general", history: [{ role: "user", content: "privado" }], documentName: "adjunto.txt", documentText: "documento" };
  assert.equal((await submit(leads, data)).statusCode, 400);
  data.contactConsent = true;
  assert.equal((await submit(leads, { ...data, message: "Mi pareja me pega" })).statusCode, 400);
  await submit(leads, data);
  await submit(leads, { ...data, fileConsent: true });
  assert.equal(sent.length, 2);
  assert.doesNotMatch(JSON.stringify(sent), /privado/);
  assert.doesNotMatch(JSON.stringify(sent[0]), /adjunto\.txt/);
  assert.equal(sent[0].attachments, undefined);
  assert.equal(sent[1].attachments[0].filename, "adjunto.txt");
});
