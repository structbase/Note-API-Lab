require("dotenv").config();
const jwt = require("jsonwebtoken");

const secret = process.env.JWT_SECRET;
const expiration = "2h";

module.exports = {
    authMiddleware: function (req, res, next) {
        let token;

        // Safely check each location
        if (req.headers.authorization) {
            token = req.headers.authorization.split(" ").pop().trim();
        } else if (req.body && req.body.token) {
            token = req.body.token;
        } else if (req.query && req.query.token) {
            token = req.query.token;
        }

        if (!token) {
            return res
                .status(401)
                .json({ message: "You must be logged in to do that." });
        }

        try {
            const { data } = jwt.verify(token, secret, { maxAge: expiration });
            req.user = data;
            next();
        } catch (err) {
            console.log("Invalid token");
            return res.status(401).json({ message: "Invalid token." });
        }
    },

    signToken: function ({ username, email, _id }) {
        const payload = { username, email, _id };

        return jwt.sign({ data: payload }, secret, { expiresIn: expiration });
    },
};
