import mongoose from "mongoose";

const watchlistItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    tmdbId: {
      type: Number,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    posterPath: String,
    backdropPath: String,
    releaseDate: String,
    voteAverage: Number,
    overview: String
  },
  { timestamps: true }
);

watchlistItemSchema.index({ user: 1, tmdbId: 1 }, { unique: true });

export default mongoose.model("WatchlistItem", watchlistItemSchema);
