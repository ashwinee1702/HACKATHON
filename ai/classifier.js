import OpenAI from "openai";

let _client = null;
function getClient() {
  if (_client) return _client;
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set (check your .env or environment).");
  }
  _client = new OpenAI({ apiKey });
  return _client;
}

export async function classifyEmergency(message) {
  const client = getClient();

  const prompt = `Classify the following emergency report into one of these categories:
  - FIRE
  - POLICE
  - MEDICAL

  Report: "${message}"

  Answer with ONLY one label (FIRE, POLICE, or MEDICAL).`;

  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 5,
    temperature: 0
  });

  const label = res?.choices?.[0]?.message?.content?.trim()?.toUpperCase();
  return ["FIRE", "POLICE", "MEDICAL"].includes(label) ? label : "GENERAL";
}