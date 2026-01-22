const { Schema, model } = require("mongoose");
const bcrypt = require("bcrypt");


const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true, // Prevents duplicate usernames
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        // Regex validation to ensure the email format is correct
        match: [/.+@.+\..+/, "Must use a valid email address"],
    },
    password: {
        type: String,
        required: true,
        minlength: 5, // Basic security constraint
    },
});

/**
 * PRE-SAVE HOOK (Middleware)
 * Automatically hashes the password before saving it to the database.
 * This ensures that even if the database is leaked, plain-text passwords remain hidden.
 */
userSchema.pre("save", async function (next) {
    if (this.isNew || this.isModified("password")) {
        const saltRounds = 10;
        this.password = await bcrypt.hash(this.password, saltRounds);
    }
    next(); // Pass control to the next middleware or save operation
});

/**
 * CUSTOM METHOD
 * A helper function added to every user document to verify passwords.
 * Use: const valid = await user.isCorrectPassword('password123');
 */
userSchema.methods.isCorrectPassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

const User = model("User", userSchema);

module.exports = User;
