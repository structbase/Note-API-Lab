const User = require("../models/User");

async function userRegister(req, res) {
    try {
        const { username, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const user = await User.create({ username, email, password });

        const userData = user.toObject();
        delete userData.password;

        res.status(201).json(userData);
    } catch (error) {
        console.error("userRegister error:", error); // <-- NEW
        res.status(500).json({ message: error.message }); // <-- NEW
    }
}

module.exports = userRegister;
