const Note = require("../models/Note");

async function deleteNote(req, res) {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return res
                .status(404)
                .json({ message: "No note found with this id!" });
        }

        // Security: Verify user owns the note before deleting
        if (note.user.toString() !== req.user._id.toString()) {
            return res
                .status(403)
                .json({ message: "Unauthorized to delete this note." });
        }

        await note.deleteOne(); // Use document method for cleaner execution
        res.json({ message: "Note deleted successfully." });
    } catch (error) {
        // Catch invalid ObjectIDs or server failures
        res.status(500).json({
            message: "Server error during deletion.",
            error: error.message,
        });
    }
}

module.exports = deleteNote;
