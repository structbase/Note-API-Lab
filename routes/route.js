/**
 * Router Configuration
 * Maps incoming HTTP requests to specific controller logic.
 */
const express = require("express");
const router = express.Router();

// Import Controllers: Each file handles a specific business logic operation.
const createNote = require("../controllers/createNote");
const deleteNote = require("../controllers/deleteNote");
const getNotes = require("../controllers/getNotes");
const updateNote = require("../controllers/updateNote");

const userRegister = require("../controllers/userRegister");
const userLogin = require("../controllers/userLogin");

// Import Middleware: The gatekeeper for protected resources.
const { authMiddleware } = require("../utils/auth");

/**
 * PUBLIC ROUTES
 * These endpoints are accessible without a JSON Web Token (JWT).
 * They allow users to create an account or obtain a token.
 */
router.post("/register", userRegister);
router.post("/login", userLogin);

/**
 * MIDDLEWARE LAYER
 * router.use() applies the authMiddleware to EVERY route defined below this line.
 * If a request lacks a valid token, the middleware stops the request here
 * and sends a 401 error, protecting all "Notes" logic.
 */
router.use(authMiddleware);

/**
 * PROTECTED ROUTES
 * These endpoints require a valid JWT.
 * The 'req.user' object is populated by authMiddleware before these controllers run.
 */
router.get("/notes", getNotes); // Read all notes for the logged-in user
router.post("/notes", createNote); // Create a new note
router.put("/notes/:id", updateNote); // Update a specific note (ownership verified in controller)
router.delete("/notes/:id", deleteNote); // delete a specific note (ownership verified in controller)

module.exports = router;
