const { buildLegalMessages } = require("./ollama");

async function askGroq(input) {
  const key = process.env.GROQ_API_KEY?.trim();
  if (!key) return null;
  const model = process.env.GROQ_MODEL?.trim() || "openai/gpt-oss-120b";
  const messages = buildLegalMessages(input);
  if (input.documentContext && !input.documentContext.text) {
    messages[0].content += "\nNo se pudo leer el archivo. Dilo claramente. Usa solo el texto que el usuario haya escrito o pegado; si falta, pide el fragmento pertinente.";
  }
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(18000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model, messages, stream: false, max_completion_tokens: 1024,
        ...(model.startsWith("openai/gpt-oss-") && { reasoning_effort: "low", include_reasoning: false })
      })
    });
    if (!response.ok) {
      console.warn("Groq HTTP", response.status);
      return null;
    }
    const choice = (await response.json()).choices?.[0];
    const answer = choice?.message?.content?.replace(/\*\*/g, "").trim();
    if (!answer || choice.finish_reason !== "stop" || answer.length > (input.draft ? 3000 : 1800)) return null;
    // No introducir plazos numéricos sin respaldo en los antecedentes aportados.
    const evidence = [input.message, input.documentContext?.text, ...input.history.filter(m => m.role === "user").map(m => m.content)].join(" ").toLowerCase().replace(/\s+/g, " ");
    const periods = answer.toLowerCase().replace(/\s+/g, " ").match(/\b\d+ (?:d[ií]as?|semanas?|meses)(?: h[aá]biles| corridos)?\b/g) || [];
    if (periods.some(period => !evidence.includes(period) &&
        !(input.cesantia && period === "24 meses" && /cotizaciones.{0,55}24 meses/i.test(answer)))) return null;
    if (input.history.some(item => item.role === "assistant" && item.content === answer.replace(/\s+/g, " "))) return null;
    return { answer, provider: "groq" };
  } catch (error) {
    console.warn("Groq no disponible", error.name);
    return null;
  }
}

module.exports = { askGroq };
