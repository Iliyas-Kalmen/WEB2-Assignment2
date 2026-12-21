function validateProfile(req, res, next) {
    const { name, email, title, biography } = req.body || {};

    if (![name, email, title, biography].every(
        field => typeof field === 'string' && field.trim()
    )) {
        return res.status(400).json({
            message: "All fields must be non-empty strings"
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            message: "Invalid email format"
        });
    }

    next();
}

module.exports = validateProfile;