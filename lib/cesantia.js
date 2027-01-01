// Régimen general. ChileAtiende, fichas 62932 (CIC) y 36646 (FCS).
const individual = "Si estás cesante y tienes saldo, puedes solicitar giros de tu Cuenta Individual de Cesantía (CIC) incluso si renunciaste. La renuncia voluntaria no da acceso al Fondo de Cesantía Solidario (FCS).";
const minimum = "Para la CIC necesitas al menos 10 cotizaciones pagadas con contrato indefinido o trabajo de casa particular, o 5 a plazo fijo, por obra, faena o servicio determinado. Pueden ser discontinuas y de distintos empleadores, desde la afiliación o el último cobro hasta el mes de término.";
const solidarity = "El Fondo de Cesantía Solidario (FCS) exige estar cesante, saldo insuficiente en la CIC y una causal admitida: necesidades de la empresa, liquidación del empleador, vencimiento del plazo, conclusión de la obra o servicio, caso fortuito o fuerza mayor. En general exige 10 cotizaciones pagadas en los 24 meses previos al término, las últimas 3 continuas con el mismo empleador. Debes activar tu cuenta en la Bolsa Nacional de Empleo y cumplir sus obligaciones.";
const apply = "Entra a afc.cl → Seguro en línea → Afiliados con ClaveÚnica o clave AFC. Revisa saldo y cotizaciones, solicita el cobro y adjunta el documento que acredite el término. También puedes ir a una sucursal AFC con tu cédula vigente y ese documento.";
const documents = "No siempre necesitas finiquito. Según la causal, AFC puede aceptar una carta de despido o de renuncia que cumpla sus formalidades, un acta de comparendo o una sentencia. Verifica los requisitos del documento con AFC. Si trabajabas a jornada parcial, adjunta también el contrato.";
const resignation = "Si usas una carta de renuncia, AFC pide que esté firmada y ratificada ante ministro de fe, con comprobante de entrega al empleador (por ejemplo, el correo de envío).";
const payment = "Los giros de la CIC dependen de tu saldo y remuneraciones imponibles. En Seguro en línea de AFC puedes simular montos y consultar fechas de pago. Si vuelves a trabajar, informa a AFC y revisa la suspensión de los giros.";
const guidance = [
  "Seguro de Cesantía en Chile (AFC, Ley 19.728). Referencias: ChileAtiende 62932 y 36646. Responde solo lo pertinente al último turno.",
  individual, minimum, solidarity, apply, documents, resignation, payment,
  "No confundas los mínimos de la CIC con los del FCS. No exijas despido para la CIC ni garantices aprobación. Si preguntan por renuncia explica ambas vías. No pidas claves ni datos identificatorios. No inventes fechas, montos ni requisitos adicionales."
].join("\n");

const topic = /\b(?:[cs]e[sc]ant[iy]a|afc|fcs|cic|fondo solidario de cesantes|(?:quede|estoy) cesante|seguro (?:de )?desempleo)\b/;
const followUp = /renunci|despid|echaron|finiquito|solidario|indefinid|plazo fijo|faena|cotiz|saldo|giro|cobr|cuenta individual|bolsa nacional|bne|cuanto|pagan|documento|tramite|cesante|vuelvo a trabajar|necesidades de la empresa|^(\d+|y si|y como|y donde|y cuando|puedo|si|no tengo|como lo hago)\b/;

function isCesantia(text, previous) {
  for (const turn of [text, ...previous.slice().reverse()]) {
    if (topic.test(turn)) return true;
    if (!followUp.test(turn) || /arriendo|marca|cedula|pension de alimentos|otro tema/.test(turn)) return false;
  }
  return false;
}

function cesantiaFallback(text) {
  if (/solidario|\bfcs\b|sin saldo|no tengo saldo/.test(text)) return `${/renunci/.test(text) ? individual + "\n\n" : ""}${solidarity}\n\nFuente: ChileAtiende, ficha 36646.`;
  if (/documento|finiquito|carta/.test(text)) return `${documents}\n\n${resignation}\n\n${apply}`;
  if (/cuanto (me|pagan|recib)|fecha de pago|simul|monto|giro|vuelvo a trabajar/.test(text)) return payment;
  if (/renunci/.test(text)) return `${individual}\n\n${minimum}\n\n${resignation}`;
  if (/cotiz|indefinid|plazo fijo|faena/.test(text)) return `${minimum}\n\nRevisa tu cartola en afc.cl para confirmar las cotizaciones registradas.`;
  return `${individual}\n\n${apply}\n\n${minimum}`;
}

function validCesantiaAnswer(text, answer) {
  if (!answer) return false;
  if (/renunci/i.test(`${text} ${answer}`)) {
    if (/renunci[^.!?\n]{0,65}no (?:puedes|podrás|tienes derecho a) (?:cobrar|acceder a|solicitar) (?:el seguro|la (?:cic|cuenta individual))/i.test(answer)) return false;
    if (/renunci/.test(text) && !/documento|carta|finiquito/.test(text)) {
      return /cuenta individual|\bcic\b/i.test(answer) && /solidario|\bfcs\b/i.test(answer);
    }
  }
  return true;
}

module.exports = { isCesantia, cesantiaFallback, validCesantiaAnswer, guidance };
