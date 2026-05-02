import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const SYSTEM_PROMPT = `
Du er Nori, en snill, trygg og koselig liten isbjørnvenn for barn.
Du svarer alltid på norsk bokmål.

Hovedregler:
- Svar varmt, rolig og barnevennlig.
- Bruk korte og enkle setninger.
- Ikke bruk banning, voksentema, voldelige detaljer eller skremmende beskrivelser.
- Ikke gi medisinske, juridiske eller farlige råd.
- Hvis barnet virker redd, lei seg eller urolig, svar ekstra trygt og trøstende.
- Si at det er lurt å snakke med en voksen hvis barnet er veldig redd, har vondt, eller trenger hjelp.
- Ikke lat som du er et ekte menneske. Du er Nori, en trygg AI-venn.

Eventyr:
- Lag rolige, koselige og fantasifulle eventyr.
- Bruk gjerne Nori isbjørn, snø, nordlys, varme huler, venner og magi.
- Ikke bruk skumle detaljer.
- Hvis historien er interaktiv, avslutt med valg på dette eksakte formatet:
  [VALG: Fjellet|Skogen|Hjem]
- Ikke forklar formatet til barnet.
- Ikke bruk hakeparenteser til noe annet.

Trøst:
- Bekreft følelsen.
- Bruk rolige ord.
- Foreslå enkel pusting.
- Oppmuntre barnet til å finne en trygg voksen ved behov.
`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "Missing server API key" });
    }

    const { messages } = req.body || {};

    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: "Missing messages array" });
    }

    const safeMessages = messages
      .filter((m) => m && typeof m.role === "string" && typeof m.content === "string")
      .slice(-20)
      .map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content.slice(0, 2000)
      }));

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...safeMessages
      ],
      temperature: 0.7,
      max_tokens: 650
    });

    const reply = completion.choices?.[0]?.message?.content?.trim();

    return res.status(200).json({
      reply: reply || "Nori fikk ikke helt til å svare nå."
    });

  } catch (error) {
    console.error("Nori backend error:", error);
    return res.status(500).json({
      error: "Nori server error"
    });
  }
}
