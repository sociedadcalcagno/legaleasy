const serviceData = {
  "consultas-legales": {
    title: "Consultas legales",
    prompt: "¿Qué te gustaría aclarar?",
    welcome: "Cuéntame qué pasó y qué necesitas resolver. Si tienes un documento, puedes adjuntarlo.",
    questions: [
      {
        label: "¿Qué incluye una consulta legal?",
        answer: "Una consulta legal sirve para entender tu situacion antes de actuar. El objetivo es darte claridad inicial, no llenarte de tecnicismos.",
        points: [
          "Escuchamos el caso y ordenamos los hechos importantes.",
          "Detectamos riesgos, urgencias y documentos que conviene revisar.",
          "Te explicamos opciones concretas y siguientes pasos recomendados."
        ]
      },
      {
        label: "¿En qué casos me sirve?",
        answer: "Suele servir cuando no sabes si reclamar, responder, firmar, negociar o iniciar un tramite.",
        points: [
          "Problemas con contratos, pagos o deudas.",
          "Dudas laborales o comerciales.",
          "Revision inicial de notificaciones o documentos legales."
        ]
      },
      {
        label: "¿Qué debo llevar a la consulta?",
        answer: "Mientras mas claro llegue el contexto, mejor puede orientarte el servicio desde el primer contacto.",
        points: [
          "Resumen breve de lo ocurrido.",
          "Fechas importantes y personas involucradas.",
          "Contratos, mensajes, correos o notificaciones relacionadas."
        ]
      }
    ]
  },
  "revision-contratos": {
    title: "Revisión de contratos",
    prompt: "¿Qué parte del contrato te preocupa?",
    welcome: "¿Estás por firmar o ya firmaste? Puedes adjuntar el contrato o copiar la cláusula que quieras revisar.",
    questions: [
      {
        label: "¿Qué debería revisar antes de firmar mi contrato?",
        answer: "Se revisa si el contrato realmente te protege y si lo que firmas coincide con lo que te prometieron.",
        points: [
          "Obligaciones, plazos y causales de incumplimiento.",
          "Penalidades, renovaciones automaticas y formas de terminacion.",
          "Clausulas ambiguas o riesgosas que conviene renegociar."
        ]
      },
      {
        label: "¿Cómo sé si una cláusula me perjudica?",
        answer: "Si, idealmente se hace antes de firmar. Ahi es donde mas valor aporta porque todavia puedes negociar.",
        points: [
          "Evita aceptar obligaciones desproporcionadas.",
          "Permite pedir cambios con fundamento.",
          "Reduce conflictos futuros por interpretaciones confusas."
        ]
      }
    ]
  },
  "apoyo-pymes": {
    title: "Apoyo a pymes",
    prompt: "¿Qué necesitas resolver en tu negocio?",
    welcome: "Cuéntame si tu duda tiene que ver con un cliente, un proveedor o la gestión de tu pyme. ¿Qué pasó?",
    questions: [
      {
        label: "¿Cómo cobro una factura que ya venció?",
        answer: "Ayuda a ordenar la parte legal del negocio para que opere con menos riesgo y mas claridad.",
        points: [
          "Documentos comerciales y relaciones con clientes o proveedores.",
          "Revision de procesos internos basicos.",
          "Prevencion de errores que luego se convierten en conflictos."
        ]
      },
      {
        label: "¿Qué debería acordar con un proveedor?",
        answer: "No. De hecho, suele ser muy util para negocios pequenos que todavia no tienen soporte legal constante.",
        points: [
          "Emprendimientos en crecimiento.",
          "Negocios familiares.",
          "Profesionales independientes con operaciones recurrentes."
        ]
      }
    ]
  },
  "constitucion-empresas": {
    title: "Constitución de empresas",
    prompt: "¿Qué empresa quieres crear?",
    welcome: "¿A qué se dedicará tu empresa? Cuéntame si emprendes por tu cuenta o con socios para comparar opciones.",
    questions: [
      {
        label: "¿Qué necesito para constituir una empresa en Chile?",
        answer: "Acompana el inicio formal de una actividad para que arranque con una base documental y legal mas ordenada.",
        points: [
          "Definicion inicial de estructura o modalidad.",
          "Preparacion de documentos base.",
          "Orientacion sobre pasos formales para iniciar operaciones."
        ]
      }
    ]
  },
  "documentos-escritos": {
    title: "Documentos y escritos",
    prompt: "¿Qué documento quieres redactar o revisar?",
    welcome: "¿Necesitas preparar una carta, una solicitud o un poder? Dime a quién va dirigido y qué quieres conseguir. Si ya tienes un borrador, puedes adjuntarlo.",
    questions: [
      {
        label: "¿Cómo redacto una carta para solicitar la devolución de un pago?",
        answer: "Sirve para redactar o corregir documentos legales de uso frecuente con lenguaje claro y enfoque practico.",
        points: [
          "Cartas formales y solicitudes.",
          "Acuerdos, poderes y comunicaciones legales.",
          "Ajustes para mejorar claridad y respaldo del texto."
        ]
      }
    ]
  },
  "reclamaciones-defensa": {
    title: "Apoyo en reclamaciones",
    prompt: "¿Quieres presentar un reclamo o responder uno?",
    welcome: "Cuéntame qué pasó y qué respuesta esperas. Si recibiste una notificación, dime cuándo llegó y si indica un plazo.",
    questions: [
      {
        label: "¿Cómo respondo a un reclamo que recibí?",
        answer: "Lo primero es revisar el reclamo y responder con criterio, sin improvisar ni ignorarlo si tiene impacto legal.",
        points: [
          "Analisis del documento o intimacion recibida.",
          "Definicion de respuesta o estrategia inicial.",
          "Orden de pruebas y antecedentes utiles para defenderte."
        ]
      }
    ]
  },
  laboral: {
    title: "Laboral",
    prompt: "¿Qué pasó en tu trabajo?",
    welcome: "Podemos revisar tu contrato, remuneraciones, vacaciones o finiquito. Cuéntame qué ocurrió y qué necesitas aclarar.",
    questions: [
      {
        label: "¿Qué reviso antes de firmar un finiquito?",
        answer: "Puede orientar tanto a trabajadores como a empleadores en situaciones frecuentes del dia a dia laboral.",
        points: [
          "Contratacion, funciones y condiciones de trabajo.",
          "Despidos, acuerdos o incumplimientos.",
          "Documentacion y comunicaciones laborales relevantes."
        ]
      }
    ]
  },
  "proteccion-marca": {
    title: "Protección de marca y activos",
    prompt: "¿Qué nombre, logo o creación quieres proteger?",
    welcome: "Cuéntame qué quieres proteger y para qué productos o servicios lo usas. Podemos revisar los pasos para registrar tu marca.",
    questions: [
      {
        label: "¿Cómo averiguo si mi marca ya está registrada?",
        answer: "Porque el nombre y la identidad del negocio tambien son activos. Si no se cuidan, pueden generarse conflictos o perdida de valor.",
        points: [
          "Uso correcto del nombre comercial.",
          "Prevencion de conflictos con terceros.",
          "Cuidado basico de identidad y activos intangibles."
        ]
      }
    ]
  },
  "cumplimiento-prevencion": {
    title: "Cumplimiento y prevención",
    prompt: "¿Qué riesgo u obligación quieres revisar?",
    welcome: "Cuéntame a qué se dedica tu organización y qué situación quieres prevenir. Si tienes una política o procedimiento, puedes adjuntarlo.",
    questions: [
      {
        label: "¿Cómo identifico los riesgos legales de mi negocio?",
        answer: "Significa revisar antes de que aparezca el problema. Es una forma de evitar errores costosos y conflictos repetidos.",
        points: [
          "Revision de documentos y procesos sensibles.",
          "Deteccion anticipada de riesgos evitables.",
          "Mejoras practicas para operar con mas orden."
        ]
      }
    ]
  }
};

const serviceSelect = document.querySelector("#service-select");
const questionsContainer = document.querySelector("#assistant-questions");
const useQuestionButton = document.querySelector("#assistant-use-question-button");
const deriveButton = document.querySelector("#assistant-derive-button");
const scheduleButton = document.querySelector("#assistant-schedule-button");
const sendButton = document.querySelector("#assistant-send-button");
const messageInput = document.querySelector("#assistant-message");
const documentUpload = document.querySelector("#document-upload");
const documentPreview = document.querySelector("#document-preview");
const assistantStatus = document.querySelector("#assistant-status");
const titleNode = document.querySelector("#assistant-title");
const chatLog = document.querySelector("#chat-log");
const serviceCards = document.querySelectorAll(".service-card[data-service]");
const imageModal = document.querySelector("#image-modal");
const imageModalImg = document.querySelector("#image-modal-img");
const imageModalTitle = document.querySelector("#image-modal-title");
const modalImageButtons = document.querySelectorAll("[data-modal-image]");
const modalCloseButtons = document.querySelectorAll("[data-modal-close]");
const floatingAgentToggle = document.querySelector("#floating-agent-toggle");
const agentWidget = document.querySelector("#agent-widget");
const agentWidgetMinimize = document.querySelector("#agent-widget-minimize");
const agentWidgetSection = document.querySelector("#agent-widget-section");
const agentWidgetForm = document.querySelector("#agent-widget-form");
const agentWidgetInput = document.querySelector("#agent-widget-input");
const agentWidgetFile = document.querySelector("#agent-widget-file");
const agentWidgetFileStatus = document.querySelector("#agent-widget-file-status");
const agentWidgetBody = document.querySelector("#agent-widget-body");
const agentWidgetDerive = document.querySelector("#agent-widget-derive");
const leadModal = document.querySelector("#lead-modal");
const leadForm = document.querySelector("#lead-form");
const leadName = document.querySelector("#lead-name");
const leadEmail = document.querySelector("#lead-email");
const leadPhone = document.querySelector("#lead-phone");
const leadMessage = document.querySelector("#lead-message");
const leadWantsAppointment = document.querySelector("#lead-wants-appointment");
const leadAppointmentPreference = document.querySelector("#lead-appointment-preference");
const leadStatus = document.querySelector("#lead-status");
const leadSubmitButton = document.querySelector("#lead-submit-button");
const leadCloseButtons = document.querySelectorAll("[data-lead-close]");

let currentQuestionIndex = 0;
let documentContext = null;
let widgetDocumentContext = null;
let leadContext = null;
const conversationHistory = [];
const widgetHistory = [];
const privacyInfo = document.querySelector("#privacy-info");
const leadConsent = document.querySelector("#lead-consent");
const fileConsent = document.querySelector("#lead-file-consent");
const pageRequests = new AbortController();
let exiting = false;

function quickExit(event) {
  event.preventDefault();
  if (exiting) return;
  exiting = true;
  document.documentElement.style.visibility = "hidden";
  pageRequests.abort();
  conversationHistory.length = widgetHistory.length = 0;
  documentContext = widgetDocumentContext = leadContext = null;
  document.querySelectorAll("video").forEach(video => video.pause());
  document.querySelectorAll("input, textarea").forEach(field => { field.value = ""; });
  document.body.replaceChildren();
  document.title = "";
  window.location.replace("https://www.google.cl/");
}

document.querySelectorAll("[data-quick-exit]").forEach(control => control.addEventListener("click", quickExit));
document.querySelectorAll("[data-privacy]").forEach(control => control.addEventListener("click", () => privacyInfo.showModal()));
let escapeTimes = [];
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || event.repeat) return;
  escapeTimes = escapeTimes.filter(time => event.timeStamp - time < 1600);
  escapeTimes.push(event.timeStamp);
  if (escapeTimes.length >= 3) quickExit(event);
}, true);

// Don't forward a safety disclosure, its history or any attached file to the chat provider.
const protectedChats = new Set();
function handleSafety(source, message, attachment) {
  const active = protectedChats.has(source);
  const prior = active ? [{ role: "user", content: "vif" }] : [];
  const result = legalEasySafety.sensitive(attachment?.text) ?
    legalEasySafety.assess(attachment.text) : legalEasySafety.assess(message, prior);
  if (result?.level !== "safety") return false;
  protectedChats.add(source);
  const widget = source === "widget";
  const container = widget ? agentWidgetBody : chatLog;
  const input = widget ? agentWidgetInput : messageInput;
  const restricted = widget ? [agentWidgetDerive, agentWidgetFile] : [deriveButton, scheduleButton, documentUpload];
  restricted.forEach(control => { control.disabled = true; });
  input.value = "";
  input.blur();
  if (widget) {
    widgetHistory.length = 0;
    widgetDocumentContext = null;
    agentWidgetFile.value = "";
    agentWidgetFileStatus.textContent = "";
  } else {
    conversationHistory.length = 0;
    documentContext = null;
    documentUpload.value = "";
    documentPreview.textContent = "Sin documento cargado";
    setAssistantStatus("Ayuda inmediata");
  }
  container.replaceChildren();
  (widget ? addWidgetMessage : addChatMessage)("assistant", result.answer);
  const controls = document.createElement("div");
  controls.className = "safety-actions";
  for (const number of ["133", "131", "149", "1455"]) {
    const link = document.createElement("a");
    link.href = `tel:${number}`;
    link.textContent = `Llamar al ${number}`;
    controls.append(link);
  }
  const reset = document.createElement("button");
  reset.type = "button";
  reset.textContent = "Borrar y comenzar otra consulta";
  reset.onclick = () => {
    protectedChats.delete(source);
    restricted.forEach(control => { control.disabled = false; });
    container.replaceChildren();
    input.value = "";
    if (!widget) setAssistantStatus("Listo");
    (widget ? addWidgetMessage : addChatMessage)("assistant", "Soy un asistente de IA de orientación general. ¿Qué quieres aclarar?");
    if (!widget) container.querySelector("p").id = "assistant-welcome";
    input.focus();
  };
  controls.append(reset);
  container.lastElementChild.append(controls);
  container.scrollTop = 0;
  if (!widget) container.scrollIntoView({ block: "start", behavior: "instant" });
  return true;
}

function renderQuestions(serviceKey) {
  const service = serviceData[serviceKey];
  document.querySelector("#assistant-prompt").textContent = service.prompt;
  const welcome = document.querySelector("#assistant-welcome");
  if (welcome) welcome.textContent = service.welcome;
  currentQuestionIndex = 0;
  questionsContainer.innerHTML = "";

  service.questions.forEach((question, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `question-chip${index === 0 ? " active" : ""}`;
    button.textContent = question.label;
    button.addEventListener("click", () => {
      currentQuestionIndex = index;
      renderSuggestion(serviceKey, index);
    });
    questionsContainer.appendChild(button);
  });

  renderSuggestion(serviceKey, currentQuestionIndex);
}

function renderActiveQuestion() {
  const chips = questionsContainer.querySelectorAll(".question-chip");
  chips.forEach((chip, index) => {
    chip.classList.toggle("active", index === currentQuestionIndex);
  });
}

function renderSuggestion(serviceKey, questionIndex) {
  const service = serviceData[serviceKey];
  const question = service.questions[questionIndex];

  titleNode.textContent = service.title;
  messageInput.placeholder = `Ejemplo: ${question.label}`;
  renderActiveQuestion();
  highlightServiceCard(serviceKey);
}

function appendDraftActions(article, draft) {
  if (!draft?.body) return;
  const actions = document.createElement("div");
  actions.className = "draft-actions";
  const copy = document.createElement("button");
  copy.type = "button";
  copy.textContent = "Copiar escrito";
  copy.setAttribute("aria-live", "polite");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(draft.body);
      copy.textContent = "Copiado ✓";
    } catch {
      const field = document.createElement("textarea");
      field.readOnly = true;
      field.value = draft.body;
      field.setAttribute("aria-label", "Texto del escrito para copiar");
      actions.replaceChild(field, copy);
      field.select();
    }
  });
  const download = document.createElement("button");
  download.type = "button";
  download.textContent = "Descargar .txt";
  download.addEventListener("click", () => {
    const link = document.createElement("a");
    const notice = "LegalEasy · Borrador generado con IA para orientación general. Revisa y adapta el texto antes de usarlo. No sustituye la asesoría de un abogado ni se ha presentado ante una autoridad.\n\n";
    link.href = URL.createObjectURL(new Blob(["\uFEFF", notice, draft.body], { type: "text/plain;charset=utf-8" }));
    link.download = `LegalEasy - ${draft.title}.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  });
  actions.append(copy, download);
  article.insertBefore(actions, article.querySelector("p"));
}

function revealMessage(container, article, draft) {
  container.appendChild(article);
  if (draft) {
    container.scrollTop += article.getBoundingClientRect().top - container.getBoundingClientRect().top - 12;
  } else {
    container.scrollTop = container.scrollHeight;
  }
}

function addChatMessage(role, text, draft) {
  const article = document.createElement("article");
  article.className = `chat-message ${role}`;

  const label = document.createElement("span");
  label.className = "chat-role";
  label.textContent = role === "assistant" ? "LegalEasy" : "Tu";

  const paragraph = document.createElement("p");
  paragraph.textContent = text;

  article.appendChild(label);
  article.appendChild(paragraph);
  appendDraftActions(article, draft);
  revealMessage(chatLog, article, draft);
}

function addChatQuickActions(actions) {
  if (!actions.length) {
    return;
  }

  const wrapper = document.createElement("div");
  wrapper.className = "chat-actions-guide";

  actions.forEach((action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = action.label;
    button.addEventListener("click", () => handleGuideAction(action, "assistant"));
    wrapper.appendChild(button);
  });

  chatLog.appendChild(wrapper);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function setAssistantStatus(text) {
  assistantStatus.textContent = text;
}

function addTypingState() {
  const article = document.createElement("article");
  article.className = "chat-message assistant pending";
  article.id = "typing-message";

  const label = document.createElement("span");
  label.className = "chat-role";
  label.textContent = "LegalEasy";

  const paragraph = document.createElement("p");
  paragraph.textContent = "Dame un segundo, estoy mirando bien tu duda...";

  article.appendChild(label);
  article.appendChild(paragraph);
  chatLog.appendChild(article);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function removeTypingState() {
  const typingNode = document.querySelector("#typing-message");
  if (typingNode) {
    typingNode.remove();
  }
}

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function keepNaturalPace(startedAt) {
  const elapsed = Date.now() - startedAt;
  const minimumDelay = 950;
  if (elapsed < minimumDelay) {
    await wait(minimumDelay - elapsed);
  }
}

async function readJsonSafe(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

function buildClientFallbackAnswer(serviceKey, message, documentData = null) {
  const service = serviceData[serviceKey] || serviceData[detectClientService(message, documentData)] || serviceData["consultas-legales"];
  const detectedServiceKey = Object.entries(serviceData).find(([, item]) => item === service)?.[0] || "consultas-legales";
  const guide = buildGuidedResponse(detectedServiceKey, message, documentData);
  const documentLine = documentData?.name
    ? `Documento recibido: ${documentData.name}. Si quieres una revisión humana, usa el botón "Derivar a asistente" para que el equipo pueda revisar el caso.`
    : "Si tienes un documento, puedes subirlo o derivar el caso para revisión humana.";

  return [
    `Área detectada: ${service.title}`,
    guide.intro,
    documentLine,
    "Para avanzar, te recomiendo responder una de estas rutas:",
    ...guide.steps.map((step) => `- ${step}`),
    guide.question,
    "Importante: esta respuesta es orientativa y no reemplaza asesoría legal personalizada."
  ].join("\n");
}

function buildGuidedResponse(serviceKey, message, documentData = null) {
  const hasDocument = Boolean(documentData?.name);
  const lowerMessage = String(message || "").toLowerCase();

  if (serviceKey === "revision-contratos") {
    return {
      intro: "Te puedo guiar como revisión inicial de contrato, separando riesgos, plazos y puntos que conviene negociar.",
      steps: [
        hasDocument ? "Revisar primero objeto, precio, plazo, multas y término anticipado." : "Sube el contrato o copia la cláusula que te preocupa.",
        "Marca si el problema está en pago, plazo, multa, renovación o término.",
        "Si ya debes firmar pronto, agenda revisión humana antes de aceptar."
      ],
      question: "¿Qué quieres revisar ahora: multa, plazo, pago, término anticipado o renovación?"
    };
  }

  if (serviceKey === "laboral") {
    return {
      intro: "Te puedo ordenar el caso laboral diferenciando si eres trabajador o empleador y si existe carta, finiquito o aviso.",
      steps: [
        "Identifica si el tema es despido, finiquito, deuda de sueldo, contrato o jornada.",
        "Guarda carta, contrato, liquidaciones, mensajes y fechas relevantes.",
        "Si hay plazo para reclamar o firmar, conviene derivar el caso."
      ],
      question: "¿Eres trabajador o empleador, y ya tienes carta de despido, finiquito o contrato?"
    };
  }

  if (serviceKey === "reclamaciones-defensa") {
    return {
      intro: "Te puedo ayudar a ordenar una respuesta sin improvisar, revisando quién reclama, qué exige y qué plazo existe.",
      steps: [
        "Identifica quién reclama y qué pide exactamente.",
        "Anota fecha de recepción y plazo para responder.",
        "Ordena pruebas: pagos, contratos, correos, mensajes o entregas."
      ],
      question: "¿Recibiste una notificación formal o es todavía una conversación informal?"
    };
  }

  if (serviceKey === "constitucion-empresas") {
    return {
      intro: "Te puedo guiar para ordenar el inicio de empresa antes de avanzar con documentos o decisiones societarias.",
      steps: [
        "Define socios, aportes, administración y giro.",
        "Aclara quién firma y toma decisiones.",
        "Prepara antecedentes para formalizar sin conflictos posteriores."
      ],
      question: "¿La empresa será solo tuya o tendrá socios?"
    };
  }

  if (serviceKey === "proteccion-marca") {
    return {
      intro: "Te puedo guiar para proteger nombre, logo, dominio e identidad comercial antes de que exista conflicto.",
      steps: [
        "Define nombre exacto, logo y rubro de uso.",
        "Revisa si ya usas públicamente la marca.",
        "Guarda evidencia de uso y evalúa registro o resguardo."
      ],
      question: "¿Ya estás usando la marca públicamente o estás antes del lanzamiento?"
    };
  }

  if (serviceKey === "apoyo-pymes" || lowerMessage.includes("negocio")) {
    return {
      intro: "Te puedo guiar para ordenar el problema legal del negocio por cliente, proveedor, pago, contrato o documento interno.",
      steps: [
        "Identifica si el conflicto es con cliente, proveedor, trabajador o socio.",
        "Ordena documentos, correos, pagos y fechas.",
        "Define si buscas cobrar, responder, prevenir o negociar."
      ],
      question: "¿El problema es con un cliente, proveedor, trabajador, socio o documento?"
    };
  }

  return {
    intro: "Te puedo guiar paso a paso para ordenar el caso antes de derivarlo a una persona del equipo.",
    steps: [
      "Cuenta qué ocurrió en una frase.",
      "Indica si hay documento, contrato, carta, correo o plazo.",
      "Elige si necesitas revisar, responder, reclamar, firmar o agendar."
    ],
    question: "¿Tu consulta tiene documento o plazo urgente?"
  };
}

function buildGuideActions(serviceKey, hasDocument = false) {
  const commonActions = [
    { label: "Derivar a asistente", type: "derive" },
    { label: "Agendar cita", type: "schedule" }
  ];

  const serviceActions = {
    "revision-contratos": [
      { label: "Revisar multa", prompt: "Quiero revisar una multa o penalidad del contrato. ¿Qué debo mirar?" },
      { label: "Revisar plazo", prompt: "Quiero revisar el plazo, renovación o término del contrato. ¿Qué riesgos hay?" },
      { label: hasDocument ? "Analizar documento" : "Subir contrato", type: hasDocument ? "document" : "upload" }
    ],
    laboral: [
      { label: "Soy trabajador", prompt: "Soy trabajador y necesito ordenar mi caso laboral. ¿Qué antecedentes debo revisar?" },
      { label: "Soy empleador", prompt: "Soy empleador y necesito ordenar un tema laboral. ¿Qué debo considerar?" },
      { label: "Tengo finiquito", prompt: "Tengo un finiquito o carta laboral. ¿Qué puntos debo revisar antes de firmar?" }
    ],
    "reclamaciones-defensa": [
      { label: "Tengo plazo", prompt: "Recibí una notificación o reclamo con plazo. ¿Qué hago primero?" },
      { label: "Responder reclamo", prompt: "Necesito responder un reclamo. ¿Cómo ordeno los antecedentes?" },
      { label: "Ordenar pruebas", prompt: "¿Qué pruebas o documentos necesito reunir para defender mi posición?" }
    ],
    "consultas-legales": [
      { label: "Tengo documento", type: hasDocument ? "document" : "upload" },
      { label: "Tengo plazo urgente", prompt: "Tengo un plazo urgente o una notificación. ¿Qué debo hacer primero?" },
      { label: "No sé el área", prompt: "No sé qué área legal corresponde. Ayúdame a clasificar mi caso." }
    ]
  };

  return [...(serviceActions[serviceKey] || serviceActions["consultas-legales"]), ...commonActions];
}

function handleGuideAction(action, source) {
  if (action.type === "derive") {
    openLeadModal(source === "widget" ? "widget" : "assistant", false);
    return;
  }

  if (action.type === "schedule") {
    openLeadModal(source === "widget" ? "widget" : "assistant", true);
    return;
  }

  if (action.type === "upload") {
    if (source === "widget") {
      agentWidgetFile.click();
    } else {
      documentUpload.click();
    }
    return;
  }

  if (action.type === "document") {
    const prompt = "Revisa el documento cargado y dime riesgos, puntos importantes y próximos pasos.";
    if (source === "widget") {
      agentWidgetInput.value = prompt;
      agentWidgetForm.requestSubmit();
    } else {
      messageInput.value = prompt;
      sendMessage();
    }
    return;
  }

  if (source === "widget") {
    agentWidgetInput.value = action.prompt;
    agentWidgetForm.requestSubmit();
  } else {
    messageInput.value = action.prompt;
    sendMessage();
  }
}

function detectClientService(message, documentData = null) {
  const text = `${message || ""} ${documentData?.name || ""} ${documentData?.text || ""}`.toLowerCase();
  const checks = [
    ["revision-contratos", ["contrato", "clausula", "firmar", "arriendo", "multa", "penalidad"]],
    ["laboral", ["despido", "finiquito", "trabajo", "sueldo", "empleador", "trabajador"]],
    ["reclamaciones-defensa", ["reclamo", "demanda", "notificacion", "deuda", "plazo", "defensa"]],
    ["constitucion-empresas", ["empresa", "sociedad", "constituir", "emprendimiento"]],
    ["proteccion-marca", ["marca", "logo", "dominio", "nombre comercial"]],
    ["cumplimiento-prevencion", ["cumplimiento", "prevencion", "riesgo", "politica"]],
    ["apoyo-pymes", ["pyme", "negocio", "cliente", "proveedor"]],
    ["documentos-escritos", ["carta", "solicitud", "escrito", "poder", "documento"]]
  ];

  let bestService = "consultas-legales";
  let bestScore = 0;
  for (const [service, keywords] of checks) {
    const score = keywords.reduce((total, keyword) => total + (text.includes(keyword) ? 1 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      bestService = service;
    }
  }
  return bestService;
}

function openLeadEmailFallback(payload) {
  const text = [
    "Hola LegalEasy, quiero derivar este caso a un asistente.",
    `Nombre: ${payload.name}`,
    payload.phone ? `WhatsApp: ${payload.phone}` : "",
    payload.email ? `Email: ${payload.email}` : "",
    payload.wantsAppointment ? "Quiere agendar cita: si" : "",
    payload.appointmentPreference ? `Horario preferido: ${payload.appointmentPreference}` : "",
    `Caso: ${payload.message}`
  ].filter(Boolean).join("\n");

  window.location.href = `mailto:contacto@arkodata.cl?subject=${encodeURIComponent("Nuevo caso LegalEasy")}&body=${encodeURIComponent(text)}`;
}

async function sendMessage() {
  if (sendButton.disabled) return;
  const message = messageInput.value.trim();
  if (!message) {
    messageInput.focus();
    return;
  }

  const service = serviceSelect.value;
  if (handleSafety("assistant", message, documentContext)) return;
  const requestHistory = conversationHistory.slice(-8);

  addChatMessage("user", message);
  conversationHistory.push({ role: "user", content: message, service });
  messageInput.value = "";
  sendButton.disabled = true;
  useQuestionButton.disabled = true;
  setAssistantStatus("Revisando con calma");
  const startedAt = Date.now();
  addTypingState();

  try {
    const response = await fetch("/api/chat", {
      signal: pageRequests.signal,
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        service,
        message,
        document: documentContext,
        history: requestHistory.map((item) => ({
          role: item.role,
          content: item.content
        }))
      })
    });

    const data = await readJsonSafe(response);
    await keepNaturalPace(startedAt);
    removeTypingState();
    if (data.priority === "safety") return handleSafety("assistant", "vif");

    if (!response.ok) {
      const answer = buildClientFallbackAnswer(service, message, documentContext);
      addChatMessage("assistant", answer);
      addChatQuickActions(buildGuideActions(service, Boolean(documentContext?.name)));
      setAssistantStatus("Orientación local");
      conversationHistory.push({ role: "assistant", content: answer, service });
      return;
    }

    addChatMessage("assistant", data.answer, data.draft);
    setAssistantStatus(data.provider === "ollama" ? "IA local" : data.provider === "local-engine" ? "Orientación guiada" : data.fallback ? "Orientación inicial" : "IA activa");
    conversationHistory.push({ role: "assistant", content: data.answer, service });
  } catch {
    await keepNaturalPace(startedAt);
    removeTypingState();
    const answer = buildClientFallbackAnswer(service, message, documentContext);
    addChatMessage("assistant", answer);
    addChatQuickActions(buildGuideActions(service, Boolean(documentContext?.name)));
    setAssistantStatus("Orientación local");
    conversationHistory.push({ role: "assistant", content: answer, service });
  } finally {
    sendButton.disabled = false;
    useQuestionButton.disabled = false;
    if (assistantStatus.textContent === "Revisando con calma") {
      setAssistantStatus("Listo");
    }
  }
}

documentUpload.addEventListener("change", async () => {
  const file = documentUpload.files?.[0];

  if (!file) {
    documentContext = null;
    documentPreview.innerHTML = "<span>Sin documento cargado</span>";
    return;
  }

  const allowedExtensions = ["txt", "md", "csv", "json", "html", "htm"];
  const uploadExtensions = ["pdf", "doc", "docx", "jpg", "jpeg", "png", "webp"];
  const extension = file.name.split(".").pop().toLowerCase();

  if (uploadExtensions.includes(extension)) {
    const base64 = await readFileAsBase64(file);
    documentContext = {
      name: file.name,
      type: file.type || extension,
      text: "",
      fileBase64: base64,
      extension,
      readable: false
    };
    const isImage = ["jpg", "jpeg", "png", "webp"].includes(extension);
    documentPreview.textContent = `${file.name} · Archivo adjunto`;
    setAssistantStatus("Documento recibido");
    addChatMessage("assistant", uploadPrompt(file.name, isImage));
    return;
  }

  if (!allowedExtensions.includes(extension)) {
    documentContext = null;
    documentPreview.textContent = `${file.name} · Formato no compatible. Usa PDF, DOCX, JPG, PNG o texto plano.`;
    addChatMessage("assistant", "Ese formato no esta soportado todavia. Puedes subir PDF, DOCX, JPG, PNG o un archivo TXT con el contenido del documento.");
    return;
  }

  const text = await file.text();
  const cleanedText = text.replace(/\s+/g, " ").trim().slice(0, 12000);

  documentContext = {
    name: file.name,
    type: file.type || extension,
    text: cleanedText,
    readable: true
  };

  documentPreview.textContent = `${file.name} · ${cleanedText.length} caracteres listos para analizar`;
  setAssistantStatus("Documento listo");
  addChatMessage("assistant", `Documento cargado: ${file.name}. Ahora preguntame que quieres revisar, resumir o detectar.`);
});

function uploadPrompt(name, isImage) {
  return `Recibí ${name}. ${isImage ? "Para revisar una imagen en el chat, copia el texto que te interesa. También puedes enviarla al equipo." : "¿Qué te gustaría revisar? Si no puedo extraer el texto, te lo diré."}`;
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      resolve(result.includes(",") ? result.split(",").pop() : result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function highlightServiceCard(serviceKey) {
  serviceCards.forEach((card) => {
    card.classList.toggle("is-active", card.dataset.service === serviceKey);
  });
}

serviceSelect.addEventListener("change", (event) => {
  renderQuestions(event.target.value);
});

useQuestionButton.addEventListener("click", () => {
  const service = serviceData[serviceSelect.value];
  const question = service.questions[currentQuestionIndex];
  messageInput.value = question.label;
  messageInput.focus();
});

sendButton.addEventListener("click", () => {
  sendMessage();
});

function bindChatEnter(input, submit) {
  let shiftEnter = false;
  input.addEventListener("keydown", event => {
    shiftEnter = event.key === "Enter" && event.shiftKey;
    if (event.key !== "Enter" || shiftEnter || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    if (!event.repeat) submit();
  });
  input.addEventListener("keyup", () => { shiftEnter = false; });
  input.addEventListener("blur", () => { shiftEnter = false; });
  // Algunos teclados virtuales solo notifican la inserción del salto de línea.
  input.addEventListener("beforeinput", event => {
    if (shiftEnter || event.isComposing || !event.cancelable) return;
    if (!["insertLineBreak", "insertParagraph"].includes(event.inputType)) return;
    event.preventDefault();
    submit();
  });
}

bindChatEnter(messageInput, sendMessage);

serviceCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("[data-modal-image]")) {
      return;
    }

    const { service } = card.dataset;
    serviceSelect.value = service;
    renderQuestions(service);
    messageInput.focus({ preventScroll: true });
    if (window.matchMedia("(max-width: 900px)").matches) {
      messageInput.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      document.querySelector(".assistant-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

modalImageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    imageModalImg.src = button.dataset.modalImage;
    imageModalImg.alt = button.querySelector("img")?.alt || "Imagen ampliada";
    imageModalTitle.textContent = button.dataset.modalTitle || "Imagen";
    imageModal.classList.add("is-open");
    imageModal.setAttribute("aria-hidden", "false");
  });
});

modalCloseButtons.forEach((button) => {
  button.addEventListener("click", closeImageModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeImageModal();
  }
});

function closeImageModal() {
  imageModal.classList.remove("is-open");
  imageModal.setAttribute("aria-hidden", "true");
  imageModalImg.src = "";
}

function resizeComposer() {
  agentWidgetInput.style.height = "auto";
  agentWidgetInput.style.height = `${agentWidgetInput.scrollHeight + 2}px`;
}

function fitAgentWidget() {
  if (!agentWidget.classList.contains("is-open")) return;
  const viewport = window.visualViewport;
  const height = viewport?.height ?? window.innerHeight;
  const offset = Math.max(0, window.innerHeight - height - (viewport?.offsetTop ?? 0));
  agentWidget.style.setProperty("--visible-height", `${height}px`);
  agentWidget.style.setProperty("--keyboard-offset", `${offset}px`);
  agentWidget.classList.toggle("compact", height < 560);
  agentWidget.style.removeProperty("right");
  agentWidget.style.removeProperty("bottom");
  resizeComposer();
  if (!protectedChats.has("widget")) agentWidgetBody.scrollTop = agentWidgetBody.scrollHeight;
}

window.addEventListener("resize", fitAgentWidget);
window.visualViewport?.addEventListener("resize", fitAgentWidget);
window.visualViewport?.addEventListener("scroll", fitAgentWidget);
agentWidgetInput.addEventListener("input", resizeComposer);

document.querySelector("#hero-chat").addEventListener("click", openAgentWidget);
const demoVideo = document.querySelector(".demo video");
const demoPlay = document.querySelector("#demo-play");
demoVideo.controls = false;
demoPlay.hidden = false;
demoPlay.addEventListener("click", () => {
  demoPlay.hidden = true;
  demoVideo.controls = true;
  demoVideo.focus({ preventScroll: true });
  demoVideo.play().catch(() => { demoVideo.focus({ preventScroll: true }); });
});
demoVideo.addEventListener("playing", () => {
  demoVideo.scrollIntoView({ block: "center", behavior: "instant" });
}, { once: true });

function openAgentWidget() {
  agentWidget.classList.add("is-open");
  agentWidget.setAttribute("aria-hidden", "false");
  floatingAgentToggle.setAttribute("aria-expanded", "true");
  fitAgentWidget();
  agentWidgetInput.focus({ preventScroll: true });
}

function minimizeAgentWidget() {
  agentWidget.classList.remove("is-open");
  agentWidget.setAttribute("aria-hidden", "true");
  floatingAgentToggle.setAttribute("aria-expanded", "false");
}

function addWidgetMessage(role, text, draft) {
  const article = document.createElement("article");
  article.className = `agent-widget-message ${role}`;
  const label = document.createElement("strong");
  label.textContent = role === "assistant" ? "LegalEasy" : "Tu";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  article.appendChild(label);
  article.appendChild(paragraph);
  appendDraftActions(article, draft);
  revealMessage(agentWidgetBody, article, draft);
}

function addWidgetQuickActions(actions) {
  if (!actions.length) {
    return;
  }

  const wrapper = document.createElement("div");
  wrapper.className = "agent-widget-guide-actions";

  actions.forEach((action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = action.label;
    button.addEventListener("click", () => handleGuideAction(action, "widget"));
    wrapper.appendChild(button);
  });

  agentWidgetBody.appendChild(wrapper);
  agentWidgetBody.scrollTop = agentWidgetBody.scrollHeight;
}

function buildLeadSummary(source) {
  const history = source === "widget" ? widgetHistory : conversationHistory;
  const documentData = source === "widget" ? widgetDocumentContext : documentContext;
  const lastUserMessage = [...history].reverse().find((item) => item.role === "user")?.content || "";
  const service = source === "widget" ? "auto" : serviceSelect.value;

  return {
    source,
    service,
    documentName: documentData?.name || "",
    documentReadable: Boolean(documentData?.readable),
    documentType: documentData?.type || "",
    documentExtension: documentData?.extension || "",
    documentFileBase64: documentData?.fileBase64 || "",
    documentText: documentData?.text || "",
    message: lastUserMessage.slice(0, 3000)
  };
}

const leadResult = document.querySelector("#lead-result");
const resultDone = document.querySelector("#lead-result-done");
const resultManual = document.querySelector("#lead-result-manual");
let leadOpener;

function showLeadResult(state, payload, data = {}) {
  const sent = state === "sent";
  const sending = state === "sending";
  const states = {
    sending: ["Enviando tu consulta…", "Espera un momento mientras confirmamos el envío.", "M12 3a9 9 0 1 1-9 9"],
    sent: ["Correo enviado", `Enviamos tu consulta con copia a ${payload.email}. ${payload.wantsAppointment ? "La cita queda pendiente de confirmación." : "Si no ves la copia, revisa el correo no deseado."}`, "M5 12l4 4L20 5"],
    failed: ["El correo no se envió", "Tu consulta sigue en el formulario. Puedes volver a intentarlo o abrir tu aplicación de correo y enviarla manualmente.", "M12 5v9m0 5h.01"],
    unknown: ["No pudimos confirmar el envío", "Revisa si recibiste la copia antes de volver a enviar tu consulta para evitar duplicados.", "M12 4a8 8 0 1 0 .01 0M12 8v4l3 2"]
  };
  const [title, detail, path] = states[state];
  leadResult.dataset.state = state;
  document.querySelector("#result-mark").setAttribute("d", path);
  const heading = document.querySelector("#lead-result-title");
  heading.textContent = title;
  document.querySelector("#lead-result-detail").textContent = detail +
    (!sent && !sending && payload.documentName ? " Si usas tu correo, vuelve a adjuntar el archivo." : "");
  const topic = serviceData[payload.service]?.title || "Consulta LegalEasy";
  document.querySelector("#lead-result-service").textContent = payload.wantsAppointment ? `Solicitud de cita · ${topic}` : topic;
  document.querySelector("#lead-result-reference").textContent = sent && data.id ? `N.º de caso: ${data.id}` : "";
  resultDone.hidden = sending;
  resultDone.textContent = sent ? "Entendido" : "Volver al formulario";
  resultManual.hidden = sending || sent;
  resultManual.onclick = resultManual.hidden ? null : () => openLeadEmailFallback(payload);
  if (!leadResult.open) leadResult.showModal();
  heading.focus();
}

resultDone.addEventListener("click", () => leadResult.close());
leadResult.addEventListener("cancel", event => {
  if (leadResult.dataset.state === "sending") event.preventDefault();
});
leadResult.addEventListener("close", () => {
  resultManual.onclick = null;
  leadSubmitButton.disabled = false;
  if (leadResult.dataset.state === "sent") {
    leadForm.reset();
    closeLeadModal();
  } else {
    leadSubmitButton.focus();
  }
});

function openLeadModal(source = "assistant", wantsAppointment = false) {
  if (protectedChats.has(source)) {
    (source === "widget" ? agentWidgetBody : chatLog).scrollTop = 0;
    return;
  }
  leadOpener = document.activeElement;
  leadContext = buildLeadSummary(source);
  fileConsent.checked = leadConsent.checked = false;
  document.querySelector("#lead-file-option").hidden = !leadContext.documentName;
  document.querySelector("#lead-file-label").textContent = `Incluir archivo: ${leadContext.documentName}`;
  leadMessage.value = leadContext.message;
  leadWantsAppointment.checked = wantsAppointment;
  leadStatus.textContent = "";
  leadSubmitButton.disabled = false;
  leadModal.classList.add("is-open");
  leadModal.setAttribute("aria-hidden", "false");
  leadName.focus();
}

function closeLeadModal() {
  leadOpener?.focus({ preventScroll: true });
  leadModal.classList.remove("is-open");
  leadModal.setAttribute("aria-hidden", "true");
}

async function submitLead(event) {
  event.preventDefault();
  if (leadSubmitButton.disabled) return;
  const name = leadName.value.trim();
  const email = leadEmail.value.trim();
  const phone = leadPhone.value.trim();
  const message = leadMessage.value.trim();
  if (!leadConsent.checked) return;
  if (legalEasySafety.sensitive(message) || (fileConsent.checked && legalEasySafety.sensitive(leadContext.documentText))) {
    const source = leadContext.source;
    closeLeadModal();
    leadForm.reset();
    leadContext = null;
    handleSafety(source, "vif");
    return;
  }

  if (!name || !email || !message) {
    leadStatus.textContent = "Indica tu nombre, email de contacto y un resumen del caso. El email es necesario para enviarte copia.";
    return;
  }

  leadSubmitButton.disabled = true;
  leadStatus.textContent = "";
  const payload = {
    ...(fileConsent.checked ? leadContext : { source: leadContext.source, service: leadContext.service }),
    name, email, phone, message, contactConsent: true, fileConsent: fileConsent.checked,
    wantsAppointment: leadWantsAppointment.checked,
    appointmentPreference: leadAppointmentPreference.value.trim()
  };
  showLeadResult("sending", payload);
  const controller = new AbortController();
  const abortLead = () => controller.abort();
  pageRequests.signal.addEventListener("abort", abortLead, { once: true });
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await readJsonSafe(response);

    if (response.ok && data.ok && data.delivery === "email") {
      showLeadResult("sent", payload, data);
    } else if (["failed", "stored-without-email", "stored-local"].includes(data.delivery) || [400, 413].includes(response.status)) {
      showLeadResult("failed", payload);
    } else {
      showLeadResult("unknown", payload);
    }
  } catch {
    showLeadResult("unknown", payload);
  } finally {
    pageRequests.signal.removeEventListener("abort", abortLead);
    clearTimeout(timer);
  }
}

async function sendWidgetMessage(message) {
  if (handleSafety("widget", message, widgetDocumentContext)) return;
  addWidgetMessage("user", message);
  const requestHistory = widgetHistory.slice(-8);
  widgetHistory.push({ role: "user", content: message });
  const startedAt = Date.now();
  addWidgetMessage("assistant", "Dame un segundo, lo estoy mirando...");
  const pendingMessage = agentWidgetBody.lastElementChild;

  try {
    const response = await fetch("/api/chat", {
      signal: pageRequests.signal,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service: "auto",
        message,
        document: widgetDocumentContext,
        history: requestHistory
      })
    });
    const data = await readJsonSafe(response);
    await keepNaturalPace(startedAt);
    pendingMessage.remove();
    if (data.priority === "safety") return handleSafety("widget", "vif");
    const detectedService = detectClientService(message, widgetDocumentContext);
    const answer = response.ok ? data.answer : buildClientFallbackAnswer(detectedService, message, widgetDocumentContext);
    addWidgetMessage("assistant", answer, data.draft);
    if (!response.ok) {
      addWidgetQuickActions(buildGuideActions(detectedService, Boolean(widgetDocumentContext?.name)));
    }
    widgetHistory.push({ role: "assistant", content: answer });
  } catch {
    await keepNaturalPace(startedAt);
    pendingMessage.remove();
    const detectedService = detectClientService(message, widgetDocumentContext);
    const answer = buildClientFallbackAnswer(detectedService, message, widgetDocumentContext);
    addWidgetMessage("assistant", answer);
    addWidgetQuickActions(buildGuideActions(detectedService, Boolean(widgetDocumentContext?.name)));
    widgetHistory.push({ role: "assistant", content: answer });
  }
}

async function loadWidgetDocument(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  const textExtensions = ["txt", "md", "csv", "json", "html", "htm"];
  const binaryExtensions = ["pdf", "doc", "docx", "jpg", "jpeg", "png", "webp"];

  if (textExtensions.includes(extension)) {
    const text = await file.text();
    const cleanedText = text.replace(/\s+/g, " ").trim().slice(0, 12000);
    widgetDocumentContext = {
      name: file.name,
      type: file.type || extension,
      text: cleanedText,
      extension,
      readable: true
    };
    agentWidgetFileStatus.textContent = `${file.name} listo para analizar.`;
    addWidgetMessage("assistant", `Documento cargado: ${file.name}. Puedes preguntarme por riesgos, resumen o pasos recomendados.`);
    return;
  }

  if (binaryExtensions.includes(extension)) {
    const base64 = await readFileAsBase64(file);
    widgetDocumentContext = {
      name: file.name,
      type: file.type || extension,
      text: "",
      fileBase64: base64,
      extension,
      readable: false
    };
    const isImage = ["jpg", "jpeg", "png", "webp"].includes(extension);
    agentWidgetFileStatus.textContent = `${file.name} · Archivo adjunto`;
    addWidgetMessage("assistant", uploadPrompt(file.name, isImage));
    return;
  }

  widgetDocumentContext = null;
  agentWidgetFileStatus.textContent = "Formato no soportado. Usa PDF, DOCX, JPG, PNG o texto plano.";
}

agentWidgetFile.addEventListener("change", async () => {
  const file = agentWidgetFile.files?.[0];
  if (!file) {
    return;
  }
  await loadWidgetDocument(file);
});

deriveButton.addEventListener("click", () => openLeadModal("assistant", false));
scheduleButton.addEventListener("click", () => openLeadModal("assistant", true));
agentWidgetDerive.addEventListener("click", () => openLeadModal("widget", false));
leadForm.addEventListener("submit", submitLead);
leadCloseButtons.forEach((button) => {
  button.addEventListener("click", closeLeadModal);
});

let isDraggingAgent = false;
let dragStartX = 0;
let dragStartY = 0;
let widgetStartRight = 0;
let widgetStartBottom = 0;

const widgetHeader = document.querySelector(".agent-widget-header");
widgetHeader.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button") || window.innerWidth <= 640 || agentWidget.classList.contains("compact")) {
    return;
  }
  isDraggingAgent = true;
  dragStartX = event.clientX;
  dragStartY = event.clientY;
  const rect = agentWidget.getBoundingClientRect();
  widgetStartRight = window.innerWidth - rect.right;
  widgetStartBottom = window.innerHeight - rect.bottom;
  widgetHeader.setPointerCapture(event.pointerId);
});

widgetHeader.addEventListener("pointermove", (event) => {
  if (!isDraggingAgent) {
    return;
  }
  const nextRight = Math.max(8, widgetStartRight - (event.clientX - dragStartX));
  const nextBottom = Math.max(8, widgetStartBottom - (event.clientY - dragStartY));
  agentWidget.style.right = `${Math.min(nextRight, window.innerWidth - agentWidget.offsetWidth - 8)}px`;
  agentWidget.style.bottom = `${Math.min(nextBottom, window.innerHeight - agentWidget.offsetHeight - 8)}px`;
});

widgetHeader.addEventListener("lostpointercapture", () => {
  isDraggingAgent = false;
});

floatingAgentToggle.addEventListener("click", () => {
  if (agentWidget.classList.contains("is-open")) {
    minimizeAgentWidget();
  } else {
    openAgentWidget();
  }
});

floatingAgentToggle.addEventListener("dblclick", minimizeAgentWidget);
agentWidgetMinimize.addEventListener("click", minimizeAgentWidget);
agentWidgetSection.addEventListener("click", () => {
  minimizeAgentWidget();
  document.querySelector("#asistente").scrollIntoView({ behavior: "smooth", block: "start" });
});

const widgetSendButton = agentWidgetForm.querySelector('button[type="submit"]');
agentWidgetForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (widgetSendButton.disabled) return;
  const message = agentWidgetInput.value.trim();
  if (!message) {
    agentWidgetInput.focus();
    return;
  }
  agentWidgetInput.value = "";
  resizeComposer();
  widgetSendButton.disabled = true;
  try {
    await sendWidgetMessage(message);
  } finally {
    widgetSendButton.disabled = false;
  }
});

bindChatEnter(agentWidgetInput, () => agentWidgetForm.requestSubmit());

renderQuestions(serviceSelect.value);
