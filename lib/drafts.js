// ChileAtiende 1399 y 120584; Dirección del Trabajo, consulta 60230 y ORD. 6510.
const wages = /(?:no (?:me |nos |le |se )?(?:(?:han|ha|quieren|quiere|estan|esta) )?pag\w*|(?:me |nos )?(?:adeuda|debe)n?|impago|falta de pago|atraso en el pago).{0,55}(?:remunera|sueldo|salario|quincena)|(?:remunera\w*|sueldo|salario|quincena).{0,42}(?:impag|adeudad|pendiente|atrasad|sin pag|no (?:me )?pag)|(?:empleador|jefe|patron|empresa).{0,24}no (?:me |nos )?(?:ha |han )?pag|no me (?:han )?pag\w*.{0,18}(?:en la pega|en el trabajo)/;
const accepted = /^(?:ok+|okey|okay|si+|ya|dale|bueno|claro|por favor|porfa|por fis|perfecto|de acuerdo|vale|hagamoslo|hazlo|mandamelo|pasamelo|damelo|envialo|enviamelo|adelante|lo quiero|quiero|gracias|po|el formato|el modelo|la carta|la denuncia|anonima|anonimo)(?: (?:ok|ya|dale|si+|por favor|porfa|porfis|gracias|po|hazlo|mandamelo|pasamelo|damelo|enviamelo|quiero|el formato|el modelo|la denuncia|anonima|anonimo|con reserva))*$/;
const kind = /\b(?:formato|modelo|borrador|plantilla|carta|correo|escrito|texto|denuncia|reclamo|solicitud|contrato|clausula|poder|recurso|demanda|ejemplo)\b/;
const writing = /\b(?:redact\w*|prepar\w*|escrib\w*|arm\w*|facilit\w*|gener\w*|compart\w*|envi\w*|mand\w*|pas\w*|elabor\w*|hag\w*|dar\w*|deje|dejo|doy|muestre|adjunt\w*)\b/;
const lawsuit = /demanda|judicial|tribunal|autodespido|despido indirecto/;
const ended = /ya no trabajo|me despidieron|me echaron|ex ?empleador|ya renuncie|^renuncie|termino (?:mi |el |la )?(?:contrato|relacion laboral)|contrato termino|ya no sigo|fui despedid/;
const confidential = "Mi DT pide tus datos. Puedes solicitar reserva de identidad, pero no se garantiza anonimato: al revisar un pago individual podrían necesitar identificarte.";
const route = "Entra a Mi DT con ClaveÚnica → Trabajador → Denuncias y solicitudes → Denuncia Laboral y por Vulneración de Derechos Fundamentales/Ley Karin. También puedes acudir a la Inspección del Trabajo. Guarda el folio.";
const formerRoute = "Si ya terminó la relación laboral en el sector privado, solicita una conciliación en la Inspección del Trabajo o en Mi DT → Trabajador → Denuncias y solicitudes → Reclamo por despido. Incluye las remuneraciones pendientes.";
const duty = "El empleador debe pagar en la fecha pactada, con períodos de pago de hasta un mes, y entregar al pagar un comprobante con el cálculo y los descuentos (arts. 54 y 55 del Código del Trabajo). Las sumas adeudadas generan reajustes e intereses (art. 63).";
const inspection = "La Inspección del Trabajo puede fiscalizar, revisar registros y aplicar multas si constata infracciones. La multa no reemplaza el pago. Si hay controversia o la deuda persiste, busca asesoría laboral pronto para evaluar el cobro judicial.";
const evidence = "Guarda contrato, liquidaciones, cartolas y mensajes. Puedes pedir el pago por escrito sin esperar respuesta para denunciar. No firmes como recibido un monto que no te pagaron.";

function wageAdvice(former) {
  const action = former ? formerRoute : `Si sigues trabajando, puedes pedir una fiscalización. ${route} ${confidential}`;
  const offer = former ? "¿Quieres que te prepare un modelo de reclamo por remuneraciones impagas para la conciliación?" :
    "¿Quieres que te prepare un formato de denuncia por remuneraciones impagas con solicitud de reserva de identidad?";
  return [duty, evidence, action, inspection, offer].join("\n\n");
}

function wageDraft(type, unpaid = true) {
  const former = type === "claim";
  const letter = type === "letter";
  const title = !unpaid ? "Solicitud de fiscalización laboral" : letter ? "Solicitud de pago de remuneraciones" : former ? "Reclamo por remuneraciones pendientes" : "Denuncia por remuneraciones impagas";
  const body = [
    `[Comuna], [fecha]\n${letter ? "A [empleador o área de remuneraciones]" : "A la Inspección del Trabajo de [comuna]"}\nAsunto: ${title}`,
    former || letter ? `${former ? "Presté" : "Presto"} servicios para [empresa, RUT si se conoce] en [dirección del lugar de trabajo], desde [fecha de ingreso]${former ? " hasta [fecha de término]" : ""}, como [cargo].` :
      "Empleador: [razón social y RUT si se conoce].\nLugar a fiscalizar: [dirección y comuna].",
    unpaid ? "La remuneración de [período] debía pagarse el [fecha pactada]. A la fecha queda pendiente [monto o diferencia por verificar]. Pagos parciales: [indicar si corresponde]." :
      "Hechos: [describir con precisión el posible incumplimiento, las fechas, el lugar y a quiénes afecta, sin incluir datos personales innecesarios].",
    !unpaid ? "Solicito fiscalizar los hechos descritos y adoptar las medidas que correspondan si se comprueba una infracción." :
      letter ? "Solicito regularizar el pago, entregar la liquidación detallada y confirmar por escrito la fecha de abono." :
      former ? "Solicito citar a mi exempleador a una audiencia de conciliación para revisar y obtener el pago de las remuneraciones pendientes, con los reajustes e intereses que correspondan." :
        "Solicito fiscalizar el pago de las remuneraciones y la entrega de los comprobantes, revisar los registros del empleador y adoptar las medidas que correspondan para regularizar el incumplimiento.",
    "Antecedentes disponibles: [indicar solo los respaldos que tengas].",
    letter || former ? "[Nombre y medio de contacto]" : "Solicito mantener en reserva mi identidad frente al empleador en cuanto sea posible. Si fuera indispensable identificarme, solicito que se me informe previamente."
  ].join("\n\n");
  const note = letter ? "Envíala al empleador y conserva una copia con constancia de recepción." :
    former ? `${formerRoute} Es un reclamo individual, no anónimo. Fuente: ChileAtiende, ficha 120584.` :
      `${confidential} ${route} Fuente: ChileAtiende, ficha 1399.`;
  return { title, body, note };
}

function draftResult({ title, body, note }) {
  return {
    answer: `Aquí tienes un borrador editable. Completa los campos entre corchetes y elimina lo que no corresponda.\n\n${body}\n\n${note}`,
    draft: { title, body }
  };
}

function genericDraft(request) {
  if (request.judicial) {
    return draftResult({
      title: "Minuta para revisión jurídica",
      body: "Minuta personal para consultar a un abogado. No presentar ante un tribunal.\n\nObjetivo: [qué necesitas resolver].\nAntecedentes: [hechos en orden cronológico].\nNotificación: [fecha de recepción, tribunal y causa, si corresponde].\nPlazos o audiencias: [copiar lo indicado en la notificación].\nDocumentos disponibles: [lista de respaldos].\nPreguntas para el profesional: [dudas y decisiones pendientes].",
      note: "LegalEasy no asume tu representación. Si hay plazos, consulta hoy a un abogado habilitado o a la Corporación de Asistencia Judicial. Esta minuta no suspende plazos."
    });
  }
  const title = request.title;
  const body = [
    `[Lugar y fecha]\nA [destinatario]\nAsunto: ${title} sobre [materia]`,
    "Antecedentes: [partes involucradas y relación entre ellas].\nHechos: [qué ocurrió, cuándo, dónde y en qué orden].",
    "Respaldo: [documentos, comunicaciones o comprobantes disponibles].",
    "Solicitud: [medida concreta que se pide y a quién].\n[Medio para recibir respuesta, si corresponde]"
  ].join("\n\n");
  return draftResult({ title, body, note: "Es una pauta inicial. Revisa los requisitos y plazos del trámite antes de presentarla. No se ha enviado nada." });
}

function planResponse(text, previous, last, hasDocument) {
  // Solo la última propuesta determina qué se aceptó. Los hechos salen del usuario.
  const proposal = last.slice(-420).split(/\b(?:quieres que|te gustaria que|puedo ayudarte a|te puedo|puedo|si quieres|necesitas que|te gustaria)\b/);
  const tail = proposal.at(-1);
  const offered = kind.test(tail) && ((proposal.length > 1 && (writing.test(tail) || /^(un|una) (formato|modelo|plantilla|borrador)/.test(tail.trim()))) ||
    /(?:quieres|necesitas|te sirve|te ofrezco|te paso|te preparo|te comparto) (?:un|una|el|la) (?:formato|modelo|borrador|plantilla|carta|correo)/.test(tail));
  const accept = text.length < 85 && accepted.test(text) && text !== "gracias" && offered;
  const explicit = kind.test(text) && !/\bno (?:quiero|necesito|me des|me hagas)\b/.test(text) &&
    /\b(?:hazme|redactame|redacta|preparame|prepara|escribeme|dame|pasame|mandame|enviame|armame|genera|(?:formato|modelo|plantilla|borrador) (?:de|para)|(?:quiero|necesito) (?:un|una) (?:formato|modelo|carta|correo|borrador))\b/.test(text);
  const request = accept ? tail : explicit ? text : "";
  const recent = previous.slice(-3).reverse();
  const wageContext = wages.test(text) || wages.test(request) || (accept && wages.test(last)) ||
    (wages.test(recent[0] || "") && (accept || explicit || /anonim|reserva de identidad|fiscaliza|inspeccion|denunciar|sigo trabajando|ya no trabajo/.test(text) || ended.test(text)));
  const former = ended.test([text, ...recent].find(t => ended.test(t) || /sigo trabajando|contrato vigente/.test(t)) || "");
  if (wageContext && request && !lawsuit.test(request) && !/arriendo|marca|pension de alimentos|honorarios|prestacion de servicios|sector publico|cliente/.test(request)) {
    const letter = /(?:carta|correo|mensaje|solicitud).{0,60}(?:empresa|empleador|jefe|pago|rrhh)/.test(request) && !/denuncia|inspeccion/.test(request);
    return { local: draftResult(wageDraft(letter ? "letter" : former || /conciliacion/.test(request) ? "claim" : "complaint")) };
  }
  if (request) {
    if (/denuncia|fiscalizacion/.test(request) && /inspeccion del trabajo|mi dt|denuncia laboral|fiscalizacion laboral/.test(`${request} ${last} ${recent[0]}`) &&
        !/karin|acoso|violencia|derechos fundamentales/.test(request)) {
      return { local: draftResult(wageDraft("complaint", false)) };
    }
    const judicial = lawsuit.test(request);
    return { draft: {
      judicial, title: judicial ? "Minuta para revisión jurídica" : `Borrador de ${request.match(kind)[0]}`,
      prompt: "El usuario pide o acaba de aceptar el último escrito ofrecido. Entrega AHORA únicamente el borrador completo en texto plano, no consejos, preguntas ni otra oferta. Incluye encabezado, hechos, petición o cláusulas según el tipo, y cierre. Usa solo hechos del usuario; marca lo desconocido entre corchetes. No inventes identificadores, hechos, plazos ni citas. No prometas anonimato ni envío. Máximo 300 palabras." +
        (judicial ? " Prepara una minuta de antecedentes para revisión profesional, no una presentación judicial definitiva." : "")
    } };
  }
  if (wageContext) {
    const prompt = [duty, inspection, evidence, route, confidential, formerRoute].join("\n");
    if (!hasDocument && !lawsuit.test(text) && !/honorarios|independiente|sector publico|funcionario|cliente|calcula|intereses|contratista/.test(text)) {
      if (/anonim|anomin|reserva de identidad/.test(text)) {
        return { local: { answer: `${former ? formerRoute : confidential}\n\n¿Quieres que te prepare un modelo de ${former ? "reclamo por remuneraciones impagas para conciliación" : "denuncia por remuneraciones impagas con reserva de identidad"}?` } };
      }
      return { local: { answer: wageAdvice(former) } };
    }
    return { worker: { name: "wages", prompt, answer: wageAdvice(former) } };
  }
  return {};
}

module.exports = { planResponse, genericDraft, draftResult };
