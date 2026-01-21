const Note = require("../models/Note");

async function updateNote(req, res) {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return res
                .status(404)
                .json({ message: "No note found with this id!" });
        }

        // Ownership check
        if (note.user.toString() !== req.user._id.toString()) {
            return res
                .status(403)
                .json({ message: "Unauthorized to update this note." });
        }

        // Use findByIdAndUpdate with runValidators to ensure schema rules apply
        const updated = await Note.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.json(updated);
    } catch (error) {
        res.status(500).json({
            message: "Update failed.",
            error: error.message,
        });
    }
}

module.exports = updateNote;
