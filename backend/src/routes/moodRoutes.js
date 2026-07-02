import express from "express";
import { moodSearch } from "../controllers/moodController.js";

const router = express.Router();

router.post("/search", moodSearch);

export default router;
