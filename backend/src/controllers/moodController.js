import { discoverMovies } from "../services/tmdbService.js";
import { parseMood } from "../services/moodService.js";

export async function moodSearch(req, res, next) {
  try {
    const { mood } = req.body;

    if (!mood || mood.trim().length < 3) {
      return res.status(400).json({ message: "Describe your mood in at least 3 characters." });
    }

    const parsedMood = await parseMood(mood);
    const data = await discoverMovies({
      with_genres: parsedMood.genreIds.join(","),
      sortBy: "popularity.desc",
      rating: 5.5
    });

    const results = (data.results || []).map((movie) => ({
      ...movie,
      moodReason: parsedMood.explanation,
      moodTone: parsedMood.tone
    }));

    res.json({ parsedMood, results });
  } catch (error) {
    next(error);
  }
}
