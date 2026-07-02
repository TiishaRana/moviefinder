import WatchlistItem from "../models/WatchlistItem.js";

export async function getWatchlist(req, res, next) {
  try {
    const items = await WatchlistItem.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ items });
  } catch (error) {
    next(error);
  }
}

export async function addToWatchlist(req, res, next) {
  try {
    const movie = req.body;

    if (!movie.tmdbId || !movie.title) {
      return res.status(400).json({ message: "tmdbId and title are required." });
    }

    const item = await WatchlistItem.findOneAndUpdate(
      { user: req.user._id, tmdbId: movie.tmdbId },
      { ...movie, user: req.user._id },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(201).json({ item });
  } catch (error) {
    next(error);
  }
}

export async function removeFromWatchlist(req, res, next) {
  try {
    await WatchlistItem.findOneAndDelete({ user: req.user._id, tmdbId: req.params.tmdbId });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
