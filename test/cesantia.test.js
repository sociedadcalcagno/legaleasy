const test = require("node:test");
const assert = require("node:assert/strict");
const { handler } = require("../netlify/functions/chat");

test("AFC: mantiene el tema, respalda una renuncia y distingue el cambio de consulta", async t => {
  const env = { ...process.env };
  t.after(() => { process.env = env; });
  Object.assign(process.env, { CHAT_MODE: "groq", GROQ_API_KEY: "test" });
  let system;
  t.mock.method(global, "fetch", async (_, options) => {
    system = JSON.parse(options.body).messages[0].content;
    return Response.json({ choices: [{ finish_reason: "stop", message: { content: "Si renunciaste no puedes cobrar el seguro." } }] });
  });
  const history = [];
  async function ask(message) {
    const response = await handler({ httpMethod: "POST", body: JSON.stringify({ service: "auto", message, history }) });
    const result = JSON.parse(response.body);
    history.push({ role: "user", content: message }, { role: "assistant", content: result.answer });
    return result;
  }
  delete process.env.GROQ_API_KEY;
  const first = await ask("como cobro el seguro de sesantia");
  assert.equal(first.service, "laboral");
  assert.match(first.answer, /afc\.cl/);
  process.env.GROQ_API_KEY = "test";
  const second = await ask("renuncie, igual puedo?");
  assert.match(second.answer, /renuncia voluntaria no impide/);
  const fixed = await ask("era a plazo fijo y tengo 6 cotizaciones pagadas, sin finiquito");
  assert.match(fixed.answer, /5 cotizaciones/);
  assert.match(fixed.answer, /cumples ese mínimo/);
  assert.match(fixed.answer, /comprobante de entrega/);
  await ask("¿Cómo reviso mi saldo en la AFC?");
  assert.match(system, /24 meses/);
  delete process.env.GROQ_API_KEY;
  assert.match((await ask("y sin finiquito?")).answer, /comprobante de entrega/);
  assert.match((await ask("y el solidario?")).answer, /no corresponde/);
  assert.doesNotMatch((await ask("quiero registrar mi marca")).answer, /cesantía|afc\.cl/i);
});
