const { Schema, model } = require("mongoose");


const noteSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true, // Automatically removes whitespace from both ends
    },
    content: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now, // Automatically timestamps the note upon creation
    },
    // RELATIONSHIP: Reference to the User model
    // Storing the ObjectId allows us to use .populate() later if needed
    // and ensures that every note belongs to a valid user.
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
});

const Note = model("Note", noteSchema);

module.exports = Note;
