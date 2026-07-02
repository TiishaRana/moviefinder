import express from "express";
import { homeCollections, listMovies, movieDetails, movieGenres } from "../controllers/movieController.js";

const router = express.Router();

router.get("/home", homeCollections);
router.get("/genres", movieGenres);
router.get("/", listMovies);
router.get("/:id", movieDetails);

export default router;
