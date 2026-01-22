const Note = require("../models/Note");

async function createNote(req, res) {
    try {
        // Validation: Ensure required fields are present in the request body
        if (!req.body.title || !req.body.content) {
            return res
                .status(400)
                .json({ message: "Title and content are required." });
        }

        // Creation: Persist the note to the database
        // We explicitly map fields to prevent 'over-posting' (users injecting unwanted fields).
        // req.user._id is populated by the authMiddleware, linking this note to the current user.
        const note = await Note.create({
            title: req.body.title,
            content: req.body.content,
            user: req.user._id,
        });

        // Success: Respond with the newly created note and a 201 (Created) status
        res.status(201).json(note);
    } catch (error) {
        // 4. Error Handling: Catch database or server issues
        // Returns 400 for validation failures 
        res.status(400).json({ message: error.message });
    }
}

module.exports = createNote;
