const express = require("express");
const router = express.Router();

const createNote = require("../controllers/createNote");
const deleteNote = require("../controllers/deleteNote");
const getNotes = require("../controllers/getNotes");
const updateNote = require("../controllers/updateNote");

const userRegister = require("../controllers/userRegister");
const userLogin = require("../controllers/userLogin");

const { authMiddleware } = require("../utils/auth");

// PUBLIC ROUTES (no auth)
router.post("/register", userRegister);
router.post("/login", userLogin);

// PROTECTED ROUTES (auth required)
router.use(authMiddleware);

router.get("/notes", getNotes);
router.post("/notes", createNote);
router.put("/notes/:id", updateNote);
router.delete("/notes/:id", deleteNote);

module.exports = router;
