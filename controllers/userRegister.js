const User = require("../models/User");

async function userRegister(req, res) {
    try {
        const { username, email, password } = req.body;

        // Uniqueness Check: Ensure the email isn't already in use.
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Creation: Pass raw data to User.create.
        const user = await User.create({ username, email, password });

        // Cleanup: Convert Mongoose doc to JS object and remove password hash
        // before sending it to the front-end for security.
        const userData = user.toObject();
        delete userData.password;

        res.status(201).json(userData);
    } catch (error) {
        // Debugging: Log detailed errors during development.
        console.error("userRegister error:", error);
        res.status(500).json({ message: error.message });
    }
}

module.exports = userRegister;
