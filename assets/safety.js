// Shared by the browser and Netlify. These replies never require a model or a lead.
const legalEasySafety = (() => {
  const normalize = value => String(value || "").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const danger = /\b(vif|violencia (?:intra ?familiar|domestica|de genero|de pareja)|maltrato (?:infantil|familiar|fisico)|abuso sexual|agresion sexual|violacion sexual|me violo|me pego|me pega|me golpe\w*|me esta pegando|me maltrata|me agredio|me amenazo de muerte|me amenaza con matarme|me quiere matar|me va a matar|estoy en peligro|no estoy a salvo|no estoy segur[oa] en casa|tengo miedo de (?:mi |volver a casa)|me encerro|me tiene encerrad[oa])\b|(?:pareja|pololo|polola|espos[oa]|marido|ex pareja|papa|mama|padrastro|madrastra).{0,50}\b(?:amenaz\w*|golpe\w*|pega\w*|agred\w*|maltrat\w*|controla mi|revisa mi celular|persigue|abusa\w*)\b|(?:golpe\w*|peg\w*|abus\w*|maltrat\w*) a (?:mi|un|una|su) (?:hij[oa]|nin[oa]|herman[ao]|mama|menor)\b/;
  const court = /\b(?:audiencia|citacion judicial|plazo judicial|notificacion judicial|me notificaron una demanda|me llego una demanda|me demandaron|orden de desalojo|orden de detencion|vence (?:hoy|manana)|juicio manana)\b/;
  const judicialWriting = /\b(?:demanda|querella|contestacion de demanda|escrito judicial|recurso de (?:proteccion|apelacion|casacion|amparo)|patrocinio y poder|escritura publica|mandato judicial)\b/;
  const request = /\b(?:redact\w*|prepar\w*|armame|quiero|haz\w*|hacer|escrib\w*|dame|formato|borrador|modelo|gener\w*|necesito|presenta\w*)\b/;
  const help = "Si hay peligro ahora, llama al 133 (Carabineros) si puedes hacerlo sin exponerte. Si necesitas atención médica urgente, llama al 131. Si es seguro, busca un lugar protegido o la compañía de alguien de confianza. No necesitas esperar una respuesta de LegalEasy.";
  const resources = "En Chile, el 149 (Fono Familia de Carabineros) orienta sobre violencia intrafamiliar. El 1455 ofrece orientación sobre violencia de género, no es un número de emergencias. También puedes pedir orientación jurídica gratuita en la Corporación de Asistencia Judicial.";
  const privacy = "No compartas nombres, ubicación ni archivos aquí. Si alguien revisa tu equipo, usa un dispositivo seguro. «Salida rápida» no borra el historial del navegador.";
  const urgent = "Revisa ahora la notificación original, el tribunal, la fecha de recepción y el plazo. Si hay una audiencia o un vencimiento próximo, busca hoy a un abogado habilitado o consulta en la Corporación de Asistencia Judicial. No esperes una respuesta por correo: este chat no presenta escritos ni suspende plazos.";
  const professional = "Para decidir cómo actuar o asumir tu defensa necesitas consultar directamente con un abogado habilitado. LegalEasy no acepta patrocinios ni representa a personas. Puedo ayudarte a organizar tus antecedentes.";

  function sensitive(value) {
    const text = normalize(value);
    return danger.test(text) ||
      /\b(?:v i f|amenazas? de muerte|me amenaz\w* con (?:matar|un arma|un cuchillo)|me amenaz\w* de muerte|me (?:esta |estan |sigue )?(?:golpeando|pegando|persiguiendo|acosando)|me (?:pegan|agreden|violan|estrangulo|intento matar)|abuso de mi|abusaron de mi|abuso infantil|violencia contra (?:la mujer|menores)|me oblig\w* a tener relaciones|no estoy a salvo)\b/.test(text);
  }

  function assess(message, history = []) {
    const text = normalize(message);
    const prior = history.filter(m => m?.role === "user");
    const active = prior.some(m => sensitive(m.content));
    if (sensitive(text) || active) {
      const safe = /^(si|estoy a salvo|ya estoy segur[oa]|si estoy a salvo|ya estoy a salvo)$/.test(text) && active;
      const report = /denunci|medida de proteccion|medidas de proteccion|orden de alejamiento/.test(text);
      const intro = safe ? "Si ya estás a salvo, puedes pedir apoyo para evaluar medidas de protección. No tienes que contar aquí lo sucedido." :
        active && /^(no|no puedo hablar|no puedo llamar)$/.test(text) ?
          "Si no puedes hablar, intenta pedir a una persona de confianza que llame por ti, solo si es seguro. No confrontes a quien te amenaza." :
          "Tu seguridad es lo primero. ¿Estás a salvo en este momento?";
      const next = safe || report ? "Para denunciar violencia intrafamiliar puedes acudir a Carabineros, la PDI, Fiscalía o un tribunal de familia. Explica si hay amenazas o menores en riesgo y solicita medidas de protección. No necesitas reunir pruebas antes de pedir ayuda." : "";
      return { level: "safety", answer: [intro, safe ? "" : help, next, resources, privacy].filter(Boolean).join("\n\n") };
    }
    if (court.test(text) && !/^que (?:es|significa)/.test(text)) return { level: "urgent", answer: urgent };
    if (/puedes (?:ser mi abogado|representarme|defenderme en juicio)|quiero (?:que me representes|contratar un abogado)|necesito (?:un abogado|representacion legal)/.test(text)) {
      return { level: "professional", answer: professional };
    }
    const last = history.at(-1);
    const accepted = /^(?:ok|dale|si|ya|claro|bueno|hazlo)(?: por favor| porfa| gracias)?$/.test(text);
    const offer = last?.role === "assistant" && accepted ? normalize(last.content).slice(-350) : "";
    if ((judicialWriting.test(text) && request.test(text)) ||
        (judicialWriting.test(offer) && /redact|prepar|borrador|modelo/.test(offer))) {
      return { level: "review", answer: professional };
    }
    return null;
  }
  return { assess, sensitive, urgent, professional };
})();

if (typeof module !== "undefined") module.exports = legalEasySafety;
