require("dotenv").config();
const User = require("../models/User");
const bcrypt = require("bcrypt");
const { signToken } = require("../utils/auth");

async function userLogin(req, res) {
    try {
        const { email, password } = req.body;

        // Identity Check: Look up the user by email.
        const user = await User.findOne({ email });
        if (!user) {
            // Security Tip: Use a generic error message so hackers don't know which part failed.
            return res
                .status(400)
                .json({ message: "Incorrect email or password." });
        }

        // Secret Verification: Compare provided plain-text password with stored hash.
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res
                .status(400)
                .json({ message: "Incorrect email or password." });
        }

        // Token Generation: Issue a JWT if credentials are valid.
        const token = signToken(user);

        // Response: Send token and basic user info (exclude sensitive data).
        return res.json({
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

module.exports = userLogin;
