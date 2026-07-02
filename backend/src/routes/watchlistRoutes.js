import express from "express";
import { addToWatchlist, getWatchlist, removeFromWatchlist } from "../controllers/watchlistController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/", getWatchlist);
router.post("/", addToWatchlist);
router.delete("/:tmdbId", removeFromWatchlist);

export default router;
