import OpenAI from "openai";

const FALLBACK_GENRE_MAP = [
  { words: ["funny", "comedy", "laugh", "light", "silly"], genreIds: [35], tone: "lighthearted" },
  { words: ["scary", "horror", "creepy", "dark", "tense"], genreIds: [27, 53], tone: "tense" },
  { words: ["romantic", "love", "date", "warm"], genreIds: [10749, 35], tone: "romantic" },
  { words: ["sad", "cry", "emotional", "heartbreaking"], genreIds: [18], tone: "emotional" },
  { words: ["action", "fight", "explosive", "fast"], genreIds: [28, 12], tone: "high-energy" },
  { words: ["mystery", "twist", "detective", "puzzle"], genreIds: [9648, 53], tone: "intriguing" },
  { words: ["space", "future", "sci-fi", "science fiction"], genreIds: [878, 12], tone: "imaginative" },
  { words: ["family", "kids", "animated", "cozy"], genreIds: [16, 10751], tone: "comforting" }
];

function fallbackMoodParse(moodText) {
  const text = moodText.toLowerCase();
  const matches = FALLBACK_GENRE_MAP.filter((entry) => entry.words.some((word) => text.includes(word)));
  const genreIds = [...new Set(matches.flatMap((entry) => entry.genreIds))];
  const tones = matches.map((entry) => entry.tone);

  return {
    genreIds: genreIds.length ? genreIds : [18],
    keywords: [],
    tone: tones[0] || "thoughtful",
    explanation: tones.length
      ? `Matched mood words to ${tones.slice(0, 3).join(", ")} films.`
      : "No exact mood words matched, so drama is used as a broad starting point."
  };
}

function normalizeMoodPayload(parsed) {
  return {
    genreIds: Array.isArray(parsed.genreIds) ? parsed.genreIds.map(Number).filter(Boolean).slice(0, 5) : [],
    keywords: Array.isArray(parsed.keywords) ? parsed.keywords.map(String).slice(0, 8) : [],
    tone: parsed.tone || "balanced",
    explanation: parsed.explanation || "Picked from the mood description."
  };
}

export async function parseMood(moodText) {
  if (!process.env.OPENAI_API_KEY) {
    return fallbackMoodParse(moodText);
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "Convert a movie mood request into JSON with genreIds, keywords, tone, and explanation. Use TMDB movie genre ids."
        },
        {
          role: "user",
          content: moodText
        }
      ]
    });

    const parsed = JSON.parse(response.choices[0].message.content);
    return normalizeMoodPayload(parsed);
  } catch (error) {
    console.warn(`OpenAI mood parsing failed, using fallback parser: ${error.message}`);
    return fallbackMoodParse(moodText);
  }
}
