const Note = require("../models/Note");

async function deleteNote(req, res) {
    try {
        // Fetch Resource: Find the note by the ID provided in the URL parameters
        const note = await Note.findById(req.params.id);

        // Existence Check: If no note is found, return 404
        if (!note) {
            return res
                .status(404)
                .json({ message: "No note found with this id!" });
        }

        // Authorization (Security): Verify Ownership
        if (note.user.toString() !== req.user._id.toString()) {
            return res
                .status(403)
                .json({ message: "Unauthorized: You do not own this note." });
        }

        // Execution: Delete the document from the database
        await note.deleteOne();

        // Success: Confirm deletion to the client
        res.json({ message: "Note deleted successfully." });
    } catch (error) {
        // Error Handling: Catch-all for database errors or malformed ObjectIDs
        res.status(500).json({
            message: "Server error during deletion.",
            error: error.message,
        });
    }
}

module.exports = deleteNote;
