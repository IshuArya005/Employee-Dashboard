const jwt = require("jsonwebtoken");

const SECRET = "abc123";

module.exports = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({ error: "No token provided" });
    }

    try {
        const data = jwt.verify(token, SECRET);
        req.user = data;
        next();
    } catch (error) {
        return res.status(401).json({ error: "Invalid token" });
    }
};