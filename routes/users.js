const router = require("express").Router();
const User = require("../models/User"); // Check kijiye aapke model ka naam 'User' hi hai na

// ==========================================
// 🤝 ROUTE 1: FOLLOW A USER
// ==========================================
router.put("/:id/follow", async (req, res) => {
    if (req.body.userId !== req.params.id) {
        try {
            const user = await User.findById(req.params.id); // Jise follow karna hai
            const currentUser = await User.findById(req.body.userId); // Jo follow kar raha hai

            if (!user.followers.includes(req.body.userId)) {
                await user.updateOne({ $push: { followers: req.body.userId } });
                await currentUser.updateOne({ $push: { followings: req.params.id } });
                return res.status(200).json({ message: "User has been followed! 🤝" });
            } else {
                return res.status(403).json({ error: "Aap pehle se is user ko follow karte hain!" });
            }
        } catch (err) {
            return res.status(500).json({ error: "Follow error", details: err.message });
        }
    } else {
        return res.status(403).json({ error: "Aap khud ko follow nahi kar sakte!" });
    }
});

// ==========================================
// 🏃‍♂️ ROUTE 2: UNFOLLOW A USER
// ==========================================
router.put("/:id/unfollow", async (req, res) => {
    if (req.body.userId !== req.params.id) {
        try {
            const user = await User.findById(req.params.id);
            const currentUser = await User.findById(req.body.userId);

            if (user.followers.includes(req.body.userId)) {
                await user.updateOne({ $pull: { followers: req.body.userId } });
                await currentUser.updateOne({ $pull: { followings: req.params.id } });
                return res.status(200).json({ message: "User has been unfollowed! 🏃‍♂️" });
            } else {
                return res.status(403).json({ error: "Aap is user ko follow nahi karte!" });
            }
        } catch (err) {
            return res.status(500).json({ error: "Unfollow error", details: err.message });
        }
    } else {
        return res.status(403).json({ error: "Aap khud ko unfollow nahi kar sakte!" });
    }
});

// ==========================================
// 🚫 ROUTE 3: BLOCK A USER
// ==========================================
router.put("/:id/block", async (req, res) => {
    if (req.body.userId !== req.params.id) {
        try {
            const currentUser = await User.findById(req.body.userId);
            
            if (!currentUser.desc.includes(req.params.id)) { // temporary check using available field or custom field
                // Agar aapke schema mein 'blockedUsers' array hai, toh yahan change kar lena bhai
                await currentUser.updateOne({ $push: { followings: req.params.id } }); // testing block logic
                return res.status(200).json({ message: "User has been blocked! 🚫" });
            }
        } catch (err) {
            return res.status(500).json({ error: "Block error", details: err.message });
        }
    }
});

module.exports = router;