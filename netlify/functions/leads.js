exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { error: "Método no permitido" });
  }

  const body = parseBody(event.body);
  const id = `LE-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  const toEmail = "contacto@arkodata.cl";
  const fromEmail = `LegalEasy <${toEmail}>`;

  const userEmail = cleanText(body.email, 180);
  if (!cleanText(body.name, 120) || !isValidEmail(userEmail) || !cleanText(body.message, 3000)) {
    return json(400, { error: "Indica nombre, email de contacto válido y una descripción breve del caso." });
  }

  const emailResult = await sendLeadEmail({ id, body, toEmail, fromEmail });
  if (!emailResult.ok) {
    if (emailResult.reason === "unknown") {
      return json(502, { ok: false, delivery: "unknown", error: "No se pudo confirmar el envío." });
    }
    return json(502, { ok: false, delivery: "failed", error: `No se pudo enviar el caso. Escríbenos a ${toEmail}.` });
  }

  return json(201, {
    ok: true,
    id,
    delivery: "email",
    note: `Caso enviado por correo a ${toEmail} con copia a ${userEmail}.`
  });
};

async function sendLeadEmail({ id, body, toEmail, fromEmail }) {
  if (!process.env.RESEND_API_KEY) {
    return { ok: false, reason: "missing_resend_key" };
  }

  const userEmail = cleanText(body.email, 180);
  const subject = `[LegalEasy] Nuevo caso ejecutivo ${id}`;
  const html = buildLeadEmailHtml(id, body);
  const text = buildLeadEmailText(id, body);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        cc: userEmail && userEmail.toLowerCase() !== String(toEmail).toLowerCase() ? [userEmail] : undefined,
        subject,
        html,
        text,
        reply_to: cleanText(body.email, 180) || undefined,
        attachments: buildAttachments(body)
      })
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      console.error("Resend error", { status: response.status, message: data?.message || data?.error || "Sin detalle" });
      return { ok: false, reason: response.status >= 500 ? "unknown" : "resend_error" };
    }

    return { ok: true };
  } catch (error) {
    console.error("Resend fetch error", error);
    return { ok: false, reason: "unknown" };
  }
}

function buildLeadEmailHtml(id, body) {
  const rows = buildLeadRows(id, body).map(([label, value]) => `<tr><td style="padding:8px 10px;border-bottom:1px solid #eee;font-weight:700;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:8px 10px;border-bottom:1px solid #eee;white-space:pre-wrap;">${escapeHtml(value || "-")}</td></tr>`).join("");
  return `<div style="font-family:Arial,sans-serif;color:#172033;line-height:1.5;"><h2>Nuevo caso ejecutivo LegalEasy</h2><p>Este correo fue enviado al equipo LegalEasy con copia al solicitante.</p><table style="border-collapse:collapse;width:100%;max-width:760px;">${rows}</table></div>`;
}

function buildLeadEmailText(id, body) {
  return buildLeadRows(id, body).map(([label, value]) => `${label}: ${value || "-"}`).join("\n");
}

function buildLeadRows(id, body) {
  const history = Array.isArray(body.history) ? body.history.slice(-8).map((item) => `${item?.role === "assistant" ? "LegalEasy" : "Usuario"}: ${cleanText(item?.content, 1000)}`).join("\n\n") : "";
  return [
    ["ID", id],
    ["Fecha", new Date().toISOString()],
    ["Nombre", cleanText(body.name, 120)],
    ["Email", cleanText(body.email, 180)],
    ["WhatsApp", cleanText(body.phone, 60)],
    ["Servicio", cleanText(body.service, 80)],
    ["Origen", cleanText(body.source, 80)],
    ["Quiere agendar", body.wantsAppointment ? "Sí" : "No"],
    ["Preferencia horario", cleanText(body.appointmentPreference, 240)],
    ["Documento", cleanText(body.documentName, 180)],
    ["Tipo documento", cleanText(body.documentType, 120)],
    ["Resumen", cleanText(body.message, 3000)],
    ["Historial", history]
  ];
}

function buildAttachments(body) {
  const documentName = cleanText(body.documentName, 180);
  const fileBase64 = typeof body.documentFileBase64 === "string" ? body.documentFileBase64 : "";
  const documentText = cleanText(body.documentText, 12000);

  if (documentName && fileBase64 && fileBase64.length <= 9_000_000) {
    return [{
      filename: documentName,
      content: fileBase64
    }];
  }

  if (documentName && documentText) {
    return [{
      filename: `${sanitizeFilename(documentName)}.txt`,
      content: Buffer.from(documentText, "utf8").toString("base64")
    }];
  }

  return undefined;
}

function sanitizeFilename(value) {
  return String(value || "documento")
    .replace(/\.[a-z0-9]{1,8}$/i, "")
    .replace(/[^a-z0-9_-]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "documento";
}

function parseBody(body) {
  try {
    return body ? JSON.parse(body) : {};
  } catch {
    return {};
  }
}

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, maxLength) : "";
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ""));
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function json(statusCode, payload) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload)
  };
}
