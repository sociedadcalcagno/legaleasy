// Cada ficha sirve como contexto del modelo y como orientación sin conexión.
// Los plazos se mantienen junto a su supuesto, no como una lista de cifras permitidas.
const topics = {
  accident: {
    match: /(?:accidente|accidente de|accidente del|lesione|me cai|choque|me corte|atropellaron|golpee).{0,50}(?:laboral|trabaj|trayecto|pega|turno|faena|oficina)|(?:trabajo|pega|trayecto).{0,36}(?:accidente|me cai|me lesione)|\b(?:diat|achs|mutual de seguridad|isl)\b/,
    source: "SUSESO, Ley 16.744 · suseso.cl/606/w3-article-625959.html",
    facts: {
      care: "Si hay una urgencia, busca atención inmediata en el centro más cercano o llama al 131. No esperes autorización de tu jefe. Cuando sea posible, avisa al empleador y acude a la mutual de tu empresa o al Instituto de Seguridad Laboral (ISL).",
      report: "El empleador debe presentar la Denuncia Individual de Accidente del Trabajo (DIAT) a la mutual o al ISL dentro de 24 horas desde que tomó conocimiento. Si no lo hace, puedes denunciar directamente. Esas 24 horas son para el empleador, no un límite para recibir atención.",
      route: "Puede ser accidente de trayecto si ocurrió en el recorrido directo entre tu habitación y el trabajo, en ambos sentidos, o entre dos trabajos. Guarda hora, recorrido, comprobantes de transporte, testigos y antecedentes de atención. La mutual o el ISL califica el origen; explica cualquier desvío o interrupción."
    }
  },
  leave: {
    match: /\b(?:li[cs]en[cs]ias? (?:medica|de salud|por enfermedad|por \d+|de \d+|electronica|en papel|rechazada)|compin|reposo medico|subsidio por incapacidad laboral)|(?:rechaz|reduj|recort|pag|dieron|entreg).{0,24}licencia(?! de conducir)|\blicencia(?:s)?\b(?! de conducir).{0,32}(?:isapre|fonasa|empleador|rechaz|pagan|dias)/,
    source: "ChileAtiende, fichas 9620, 682 y 84456 · SUSESO, Simulador SIL",
    facts: {
      filing: "Para entregar una licencia médica común en papel al empleador, el plazo del dependiente privado es de 2 días hábiles y el del público de 3 días hábiles, desde el día hábil siguiente al primer día de reposo. Si es electrónica, verifica si llegó al empleador y guarda el comprobante; si no llegó, gestiona la entrega de inmediato.",
      payment: "En el sector privado, si corresponde subsidio por enfermedad común, con hasta 10 días de licencia se paga desde el cuarto día; con 11 días o más, desde el primero. Las licencias continuas por el mismo diagnóstico pueden sumarse. Confirma la autorización y el derecho a subsidio; no apliques esta regla a accidentes laborales ni a funcionarios públicos.",
      isapre: "Si tu Isapre rechazó o redujo una licencia médica común, reclama ante la COMPIN correspondiente al domicilio registrado en tu contrato de salud. Tienes 15 días hábiles desde que recibiste la resolución. Guarda el comprobante de recepción y adjunta la resolución y los antecedentes que respondan al motivo del rechazo.",
      compin: "Si fue la COMPIN, revisa el motivo y la fecha de notificación. Sigue la vía de reposición indicada en la resolución. Si se mantiene el rechazo, puedes reclamar ante SUSESO. Para reposo injustificado pide un informe al médico tratante; para entrega tardía reúne comprobantes que expliquen el retraso.",
      unknown: "¿Quién emitió el rechazo: la Isapre o la COMPIN? Revisa la resolución y anota cuándo la recibiste. La vía de reclamo cambia según quién resolvió."
    }
  },
  pension: {
    match: /\bafp\b|cotiza[cs]iones? (?:previsionales|impagas|atrasadas)|deuda previsional|lagunas previsionales|no (?:me )?(?:pagan|pagaron|pago|aparecen) (?:mis |las )?cotizaciones/,
    source: "Superintendencia de Pensiones · spensiones.cl, Consulta de Deuda Previsional",
    facts: {
      check: "Descarga en tu AFP el certificado de cotizaciones y compara cada mes con las liquidaciones. Que figure un descuento en la liquidación no acredita el pago. Verifica en la Superintendencia de Pensiones la Consulta de Deuda Previsional y distingue entre cotización declarada y no pagada, mes no declarado y un período sin obligación de cotizar.",
      claim: "Si falta un pago, reclama en tu AFP con contrato, liquidaciones y certificado. Pide el folio y el estado de la cobranza. Puedes denunciar al empleador ante la Dirección del Trabajo y reclamar por la gestión de la AFP ante la Superintendencia de Pensiones. Si además te despidieron, pide revisión laboral pronta por las cotizaciones impagas.",
      affiliation: "Para saber en qué AFP estás, usa la Consulta de Afiliación de la Superintendencia de Pensiones. Ingresa tus datos solo en el portal oficial. La AFP gestiona pensiones; la AFC administra el Seguro de Cesantía."
    }
  },
  health: {
    match: /\b(?:fonasa|fonaza|isapres?|copago cero|libre eleccion|plan de salud|superintendencia de salud)\b/,
    source: "ChileAtiende, ficha 9715 · Superintendencia de Salud, Reclamo contra Fonasa o Isapres",
    facts: {
      coverage: "Copago Cero de Fonasa se aplica a la Modalidad de Atención Institucional de la red pública. No hace gratuita una consulta privada por Libre Elección. Eso no significa que debas pagar todo: si tu tramo, el prestador y la prestación permiten usar un bono de Fonasa, puede haber cobertura parcial. Antes de reservar, confirma el convenio y consulta el valor del bono.",
      plan: "En una Isapre, compara el plan contratado con la bonificación: prestación, prestador, red preferente, porcentaje y tope. Pide una simulación por escrito antes de atenderte. No basta el porcentaje para saber el monto final.",
      enroll: "Para afiliarte a Fonasa consulta la ficha 9715 de ChileAtiende y solicita la afiliación en línea con ClaveÚnica o en una sucursal. Si vienes de una Isapre, confirma el término de tu contrato, el certificado de desafiliación y la fecha efectiva de cobertura antes de cambiarte.",
      claim: "Si discrepas de la cobertura o bonificación, reclama primero por escrito a Fonasa o tu Isapre. Guarda el folio, el programa médico, el detalle del cobro y la respuesta. Si no responden en el plazo aplicable o no estás conforme, presenta el reclamo ante la Superintendencia de Salud. El rechazo de una licencia médica sigue otra vía."
    }
  },
  vacation: {
    match: /\b(?:[vb]aca[cs]ion(?:es)?|feriado (?:legal|anual|proporcional|progresivo))\b/,
    source: "Dirección del Trabajo · Código del Trabajo, arts. 67, 69 y 73, consultas 60177 y 60200",
    facts: {
      annual: "Bajo el Código del Trabajo, con más de un año de servicio corresponden en general 15 días hábiles de vacaciones anuales con remuneración íntegra. Son 20 días hábiles si prestas servicios en Aysén, Magallanes y la Antártica Chilena o la provincia de Palena. Importa dónde trabajas.",
      count: "Para el feriado anual legal se excluyen sábados, domingos y festivos, incluso si normalmente trabajas el sábado.",
      end: "Si termina el contrato, incluso por renuncia, revisa en el finiquito el feriado pendiente y el proporcional. Para estimarlo necesitas la fecha de ingreso o última anualidad, fecha de término, días usados y remuneración. Al proyectar los días hábiles desde el día siguiente al término también se indemnizan los sábados, domingos y festivos comprendidos en ese período."
    }
  },
  severance: {
    match: /indemni[zs]a|anos de servicio|necesidades de la empresa|aviso previo|mes de aviso|desahucio laboral/,
    source: "Dirección del Trabajo · consulta 60593, Código del Trabajo, arts. 161 a 163 y 172",
    facts: {
      cause: "La indemnización legal por años de servicio depende de la causal. En el régimen general, si el empleador aplica el artículo 161 (por ejemplo, necesidades de la empresa) y llevas un año o más, corresponde revisar este pago. La renuncia voluntaria por sí sola no lo genera; revisa pactos especiales, remuneraciones pendientes y vacaciones.",
      amount: "En ese supuesto, salvo pacto más favorable o régimen especial, son 30 días de la última remuneración mensual computable por año continuo con el mismo empleador y por la fracción superior a 6 meses. Exactamente 6 meses adicionales no redondean. Tope general: 330 días de remuneración. Verifica la base legal y su tope; no uses solo el sueldo base ni el líquido.",
      notice: "Si se aplica el artículo 161, revisa por separado el aviso escrito con al menos 30 días de anticipación o la indemnización sustitutiva equivalente a la última remuneración mensual computable. No confundas ese pago con la indemnización por años de servicio."
    }
  }
};

const names = Object.keys(topics);
function identify(text) {
  if (/licencia de conducir|vuelo|arriendo|equipaje|consumidor|vacaciones escolares/.test(text)) return;
  return names.find(name => topics[name].match.test(text));
}

const continuation = /^(?:y |pero |si |no |es |fue |soy |en |tengo |llevo |trabajo |me |son |como |donde |cuanto|que |\d|sector |privado|publico|electronica|en papel|el |la )/;
const related = {
  leave: /isapre|fonasa|compin|reposo|privado|publico|papel|electronica|subsidio|dias|rechaz|apel|reclam|entreg|pag|medico/,
  vacation: /enero|dias|sabado|domingo|feriado|festivo|trabajo en|magallanes|aysen|palena|proporcional|renunci|finiquito|cuentan/,
  severance: /anos?|meses?|antiguedad|causal|aviso|calculo|renunci|despid|remuneracion/,
  pension: /cartola|deuda|cotiz|descuent|pago|reclam|denunci|empleador/,
  health: /afiliar|cobertura|bono|bonific|copago|reclam|respond|privad|clinica|hospital|plan|desafili/,
  accident: /jefe|empleador|recorrido|camino|trayecto|testigo|desvio|mutual|denunci|aviso|atencion/
};
const change = /arriendo|marca|cedula|otro tema|licencia de conducir|cesantia|\bafc\b|divorcio|pension de alimentos|vacaciones escolares|herencia|pasaporte|equipaje|vuelo/;

function workerGuidance(text, previous = []) {
  let name = identify(text);
  const past = [];
  for (const turn of previous.slice().reverse()) {
    const prior = identify(turn);
    if (prior) {
      // "Fue la Isapre" puede precisar una licencia, sin pasar a cobertura del plan.
      if (prior === "leave" && /^(?:fue |mi |la |soy de |estoy en )*(?:isapre|fonasa)$/.test(text)) name = prior;
      if (!name && !change.test(text) && (related[prior].test(text) || /^(y )?(ahora )?(que hago|como lo hago|donde|cuanto|como reclamo)$/.test(text))) name = prior;
      if (prior === name) {
        past.push(turn);
        if (name === "leave" && !/rechaz|reduj|recort/.test(turn)) continue;
      }
      break;
    }
    if (!continuation.test(turn) || change.test(turn)) break;
    if (!name || related[name].test(turn)) past.push(turn);
  }
  if (!name) return null;
  const { facts, source } = topics[name];
  const context = [text, ...past].join(" ");
  let keys;
  switch (name) {
    case "accident":
      keys = /trayecto|camino|yendo|volviendo|hacia|rumbo|ida a|vuelta/.test(context) ? ["care", "route", "report"] : ["care", "report"];
      break;
    case "leave":
      if (/rechaz|reduj|recort|apelar|deneg/.test(context)) {
        const authority = context.match(/\b(isapre|compin|fonasa)\b/)?.[1];
        keys = [authority === "isapre" ? "isapre" : authority ? "compin" : "unknown"];
      } else keys = /pag|subsidio|cuanto|de \d+ dias/.test(context) ? ["payment"] : ["filing"];
      break;
    case "pension":
      keys = /que afp|cual es mi afp|afiliado/.test(text) ? ["affiliation"] : /reclam|denunci/.test(text) ? ["claim"] : ["check", "claim"];
      break;
    case "health":
      keys = /reclam|rechaz|no (?:me )?cubr|negaron|no me respond/.test(text) ? ["claim"] :
        /afiliar|cambiar|pasar|inscrib/.test(text) && /fonasa/.test(context) ? ["enroll"] :
        /isapre/.test(context) ? ["plan", "claim"] : ["coverage"];
      break;
    case "vacation":
      keys = /finiquito|proporcional|renunci|despid/.test(context) ? ["end"] :
        /sabado|domingo|festivo|enero|cuentan|descuenta/.test(text) ? ["count"] : ["annual", "count"];
      break;
    case "severance":
      keys = /aviso/.test(text) ? ["notice"] : ["cause", "amount"];
      break;
  }
  const parts = keys.map(key => facts[key]);
  let direct = name === "accident" && /me cai|me accidente|me lesione|que hago|no (?:quiere|hizo|aviso)|atropellaron/.test(text);
  if (name === "health" && keys[0] === "coverage" && /copago cero|libre eleccion|consulta privada/.test(text) && !/urgencia|ges|pad\b/.test(text)) direct = true;
  if (name === "pension" && keys[0] === "check" && /no (?:me )?(?:aparecen|figuran|pagan|pagaron)|impagas/.test(text) && !/jubil|independiente|honorarios/.test(text)) direct = true;
  if (name === "leave" && /rechaz|reduj|recort/.test(context) && !/judicial|despido|finiquito|apel[eao] |ya reclame|ya hice|ya fui/.test(text)) {
    direct = true;
  }
  if (name === "leave" && keys[0] === "payment" && !/publico|continu|maternal|prenatal|postnatal|accidente|laboral|prorroga/.test(context)) {
    const days = context.match(/\b(?:licencia(?: medica)? (?:de |por )?|son |me dieron )(\d{1,2}) dias\b/)?.[1];
    if (+days > 0 && /pag|subsidio/.test(context)) {
      const paid = +days > 10 ? +days : Math.max(0, +days - 3);
      parts.unshift(`Si es una licencia común aislada del sector privado y cumples los requisitos, de ${days} días de reposo corresponden ${paid} días de subsidio.`);
      direct = true;
    }
  }
  if (name === "vacation" && keys[0] === "count" && /sabado|domingo|festivo|(?:1|primero) de enero/.test(text) && !/progresiv|sector publico|turno especial/.test(context)) {
    if (/\b(?:1|primero) de enero/.test(text)) parts.unshift("El 1 de enero es festivo y no consume un día de vacaciones.");
    direct = true;
  }
  if (name === "severance" && /necesidades de la empresa/.test(context) && !/aviso|renunci|no fue|no es|pacto|fuero|licencia/.test(context)) {
    const tenure = context.match(/\b(\d{1,2}) anos?(?: y)? (\d{1,2}) meses?\b/);
    if (tenure && +tenure[1] > 0 && +tenure[1] < 35 && +tenure[2] < 12) {
      const years = Math.min(11, Number(tenure[1]) + Number(+tenure[2] > 6));
      parts[0] = `Si esos son tus años y meses continuos con el mismo empleador y la causal es necesidades de la empresa, el cálculo general por años de servicio considera ${years} ${years === 1 ? "año" : "años"}.`;
      direct = true;
    }
  }
  return {
    name, direct, answer: `${parts.join("\n\n")}\n\nFuente: ${source}.`,
    prompt: `Referencia chilena: ${source}. Usa solo las reglas aplicables. No inventes plazos ni mezcles regímenes. Responde la pregunta actual, sin pedir datos sensibles.\n${Object.values(facts).join("\n")}`
  };
}

module.exports = { workerGuidance };
