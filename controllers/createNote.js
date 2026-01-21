const Note = require("../models/Note");

async function createNote(req, res) {
    try {
        // Ensure content exists before attempting creation
        if (!req.body.title && !req.body.text) {
            return res
                .status(400)
                .json({ message: "Note content is required." });
        }

        const note = await Note.create({
            ...req.body,
            user: req.user._id, // Assign note to the authenticated user
        });
        res.status(201).json(note);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

module.exports = createNote;
