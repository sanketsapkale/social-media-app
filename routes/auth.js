const router = require("express").Router();
const User = require("../models/User");

// ==========================================
// 📝 ROUTE: REGISTER A NEW USER
// ==========================================
router.post("/register", async (req, res) => {
    try {
        // Naya user create kar rahe hain
        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: req.body.password, // Abhi simple password bina hashing ke rakh rahe hain testing ke liye
        });

        // User ko database mein save kar rahe hain
        const user = await newUser.save();
        return res.status(200).json(user);
    } catch (err) {
        return res.status(500).json({ error: "Register karne mein error aaya", details: err.message });
    }
});

module.exports = router;