const test = require("node:test");
const assert = require("node:assert/strict");
const { handler } = require("../netlify/functions/chat");

function conversation(history = []) {
  return async message => {
    const response = await handler({ httpMethod: "POST", body: JSON.stringify({ service: "auto", message, history }) });
    assert.equal(response.statusCode, 200);
    const data = JSON.parse(response.body);
    history.push({ role: "user", content: message }, { role: "assistant", content: data.answer });
    return data;
  };
}

test("Sueldo impago → ok entrega la denuncia editable con reserva, incluso sin IA", async () => {
  const ask = conversation();
  const advice = await ask("si mi empleador no me paga mi remuneracion que hago?");
  assert.match(advice.answer, /fiscalizar/);
  assert.match(advice.answer, /formato de denuncia/);
  const result = await ask("ok");
  assert.match(result.draft.body, /Inspección del Trabajo/);
  assert.match(result.draft.body, /remuneración de \[período\]/);
  assert.match(result.draft.body, /reserva mi identidad/);
  assert.doesNotMatch(result.draft.body, /nombre|¿Quieres|Mi DT/);
  assert.match(result.answer, /no se garantiza anonimato/);
});

test("Al terminar el contrato entrega reclamo para conciliación, no denuncia anónima", async () => {
  const ask = conversation();
  await ask("me deben el sueldo y ya no trabajo ahi");
  const result = await ask("sí, por favor");
  assert.match(result.draft.body, /audiencia de conciliación/);
  assert.doesNotMatch(result.draft.body, /reserva mi identidad/);
});

test("Acepta ofertas antiguas, pero no confunde una negativa o cambio de tema", async () => {
  const ask = conversation([
    { role: "user", content: "No me han pagado el sueldo" },
    { role: "assistant", content: "¿Te gustaría que te prepare un formato de denuncia anónima?" }
  ]);
  assert.match((await ask("ok gracias")).draft.body, /fiscalizar el pago/);
  assert.equal((await ask("gracias")).draft, undefined);
});

test("Una oferta contractual se transforma en texto para descargar, no en otra pregunta", async t => {
  const env = { ...process.env };
  t.after(() => { process.env = env; });
  Object.assign(process.env, { CHAT_MODE: "groq", GROQ_API_KEY: "test" });
  let messages;
  const body = "A [arrendador]\nSolicito la devolución de la garantía del inmueble ubicado en [dirección], conforme al contrato de arriendo.\n[Nombre]";
  t.mock.method(global, "fetch", async (_, options) => {
    messages = JSON.parse(options.body).messages;
    return Response.json({ choices: [{ finish_reason: "stop", message: { content: body } }] });
  });
  const ask = conversation([
    { role: "user", content: "Tengo un problema con mi arriendo" },
    { role: "assistant", content: "¿Quieres que redacte una carta para pedir tu garantía?" }
  ]);
  const result = await ask("dale");
  assert.match(messages[0].content, /Entrega AHORA/);
  assert.equal(result.draft.body, body);
  assert.equal((await ask("no, quiero registrar mi marca")).draft, undefined);
});
