
const express = require("express");
const path = require("path");
const connectDB = require("./config/connection");
const routes = require("./routes/route");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

/**
 * MIDDLEWARE
 * These parse incoming request data so they are available under req.body.
 */
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded data (from HTML forms)
app.use(express.json()); // Parses JSON data (from API requests)

/**
 * API ROUTES
 * Prefixing with '/api', we ensure all backend routes (e.g., /api/notes)
 */
app.use("/api", routes);

// Serve static assets & handle SPA routing in production

if (process.env.NODE_ENV === "production") {
    // Adjust this path based on where your server.js lives!
    const buildPath = path.join(__dirname, "../client/build");

    app.use(express.static(buildPath));

    // The "Catch-all" handler: for any request that doesn't match an API route,
    // send back the index.html file from the React/Vue build.
    app.get("*", (req, res) => {
        res.sendFile(path.join(buildPath, "index.html"));
    });
}

/**
 * DATABASE INITIALIZATION
 * Waiting for a successful MongoDB connection before starting the server.
 */
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
});
