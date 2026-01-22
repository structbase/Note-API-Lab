const Note = require("../models/Note");

async function updateNote(req, res) {
    try {
        // findOneAndUpdate performs the check and the update simultaneously.
        // We include 'user: req.user._id' in the filter to prevent editing others' notes.
        const updated = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id }, // Filter: Must match ID AND User
            req.body, // Data: New values from request
            { new: true, runValidators: true }, // Options: Return the new doc & validate types
        );

        // Check Result: If null, either the note doesn't exist OR it belongs to someone else.
        if (!updated) {
            return res
                .status(404)
                .json({ message: "No note found or not authorized." });
        }

        // Success: Send the updated document back to the UI.
        res.json(updated);
    } catch (error) {
        res.status(500).json({
            message: "Update failed.",
            error: error.message,
        });
    }
}

module.exports = updateNote;
