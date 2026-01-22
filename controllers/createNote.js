const Note = require("../models/Note");

async function createNote(req, res) {
    try {
        // Ensure content exists before attempting creation
        if (!req.body.title || !req.body.content) {
            return res
                .status(400)
                .json({ message: "Title and content are required." });
        }

        const note = await Note.create({
            title: req.body.title,
            content: req.body.content,
            user: req.user._id,
        });
        res.status(201).json(note);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

module.exports = createNote;
