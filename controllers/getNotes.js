const Note = require("../models/Note");

async function getNotes(req, res) {
    try {
        // Filter query to ensure users only see their own data
        const notes = await Note.find({ user: req.user._id }).sort({
            createdAt: -1,
        });
        res.json(notes);
    } catch (error) {
        res.status(500).json({ message: "Could not fetch notes." });
    }
}

module.exports = getNotes; // Exported as a single function for consistency
