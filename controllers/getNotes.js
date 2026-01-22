const Note = require("../models/Note");

async function getNotes(req, res) {
    try {
        // Data Isolation: We pass { user: req.user._id } to the query.
        // Sorting: .sort({ createdAt: -1 }) returns the newest notes first.
        const notes = await Note.find({ user: req.user._id }).sort({
            createdAt: -1,
        });

        // Success: Return the array of notes (even if empty) to the client.
        res.json(notes);
    } catch (error) {
        // Error: Standard 500 server error for database connection issues.
        res.status(500).json({ message: "Could not fetch notes." });
    }
}

module.exports = getNotes;
