const test = require("node:test");
const assert = require("node:assert/strict");
const { handler } = require("../netlify/functions/chat");

// Mantener las pruebas fuera de cualquier cuenta o servidor configurado en el entorno.
test.beforeEach(t => {
  const env = { ...process.env };
  t.after(() => { process.env = env; });
  process.env.CHAT_MODE = "groq";
  delete process.env.GROQ_API_KEY;
});

function chat() {
  const history = [];
  return async message => {
    const result = await handler({ httpMethod: "POST", body: JSON.stringify({ service: "auto", message, history }) });
    assert.equal(result.statusCode, 200);
    const { answer } = JSON.parse(result.body);
    history.push({ role: "user", content: message }, { role: "assistant", content: answer });
    return answer;
  };
}

test("Licencia rechazada: identifica la autoridad antes de indicar una vía", async () => {
  const ask = chat();
  assert.match(await ask("me rechazaron la licencia médica"), /Quién emitió/);
  assert.match(await ask("fue la isapre"), /COMPIN.*15 días hábiles/);
  assert.doesNotMatch(await ask("y para renovar mi licencia de conducir?"), /COMPIN/);
});

test("Distingue vacaciones, accidente de trayecto y antigüedad exacta", async () => {
  const ask = chat();
  assert.match(await ask("¿El 1 de enero se descuenta de mis vacaciones?"), /no consume/);
  assert.match(await ask("me cai camino a la pega, que hago"), /recorrido directo.*DIAT/s);
  assert.match(await ask("me echaron por necesidades de la empresa con 3 años y 6 meses"), /considera 3 años/);
  assert.match(await ask("no, son 3 años y 7 meses"), /considera 4 años/);
});

test("Ante cuota agotada usa fuentes por tema y no arrastra la última respuesta del agente", async t => {
  Object.assign(process.env, { CHAT_MODE: "groq", GROQ_API_KEY: "test" });
  let system;
  t.mock.method(global, "fetch", async (_, options) => {
    system = JSON.parse(options.body).messages[0].content;
    return new Response(null, { status: 429 });
  });
  const ask = chat();
  assert.match(await ask("¿Cómo reviso mis cotizaciones en la AFP?"), /certificado de cotizaciones/);
  assert.match(system, /Consulta de Deuda Previsional/);
  assert.match(await ask("¿Qué cubre Fonasa?"), /Libre Elección/);
  assert.doesNotMatch(system, /Consulta de Deuda Previsional/);
  assert.match(await ask("¿Y el copago cero en una consulta privada?"), /cobertura parcial/);
  assert.match(await ask("Mi isapre no cubre una operación, dónde reclamo"), /Superintendencia de Salud/);
  assert.match(await ask("¿Desde cuándo pagan una licencia médica de 7 días?"), /4 días de subsidio/);
  assert.match(await ask("¿Cuánto pagan por licencia de 11 días?"), /11 días de subsidio/);
});
