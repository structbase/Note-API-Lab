const Note = require("../models/Note");

async function updateNote(req, res) {
    try {
        const updated = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            req.body,
            { new: true, runValidators: true },
        );

        if (!updated) {
            return res
                .status(404)
                .json({ message: "No note found or not authorized." });
        }

        res.json(updated);
    } catch (error) {
        res.status(500).json({
            message: "Update failed.",
            error: error.message,
        });
    }
}

module.exports = updateNote;
