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
    const answer = choice?.message?.content?.trim();
    if (!answer || choice.finish_reason !== "stop" || answer.length > 1800) return null;
    if (input.history.some(item => item.role === "assistant" && item.content === answer.replace(/\s+/g, " "))) return null;
    return { answer, provider: "groq" };
  } catch (error) {
    console.warn("Groq no disponible", error.name);
    return null;
  }
}

module.exports = { askGroq };
