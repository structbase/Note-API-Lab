const express = require("express");
const router = express.Router();

const createNote = require("../controllers/createNote");
const deleteNote = require("../controllers/deleteNote");
const getNotes = require("../controllers/getNotes");
const updateNote = require("../controllers/updateNote");

const { authMiddleware } = require("../utils/auth");

// Protect all routes
router.use(authMiddleware);

router.get("/api/notes", getNotes);
router.post("/api/notes", createNote);
router.put("/api/notes/:id", updateNote);
router.delete("/api/notes/:id", deleteNote);

module.exports = router;
