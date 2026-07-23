const router = require("express").Router();
const Post = require("../models/Post");

// ==========================================
// ➕ ROUTE 1: CREATE A POST (Post banana)
// ==========================================
router.post("/", async (req, res) => {
    const newPost = new Post(req.body);
    try {
        const savedPost = await newPost.save();
        return res.status(200).json(savedPost);
    } catch (err) {
        return res.status(500).json({ error: "Post create nahi ho payi", details: err.message });
    }
});

// ==========================================
// 🌐 ROUTE 2: GET ALL POSTS (Saari posts dekhna)
// ==========================================
router.get("/all", async (req, res) => {
    try {
        // Database se saari posts nikalenge aur nayi post sabse upar dikhayenge
        const posts = await Post.find().sort({ createdAt: -1 });
        return res.status(200).json(posts);
    } catch (err) {
        return res.status(500).json({ error: "Posts fetch nahi ho payin", details: err.message });
    }
});

// ==========================================
// 🔴 ROUTE 3: LIKE / DISLIKE A POST
// ==========================================
router.put("/:id/like", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post.likes.includes(req.body.userId)) {
            await post.updateOne({ $push: { likes: req.body.userId } });
            return res.status(200).json({ message: "The post has been liked! 👍" });
        } else {
            await post.updateOne({ $pull: { likes: req.body.userId } });
            return res.status(200).json({ message: "The post has been disliked/unliked! 👎" });
        }
    } catch (err) {
        return res.status(500).json({ error: "Like error", details: err.message });
    }
});

// ==========================================
// 💬 ROUTE 4: ADD A COMMENT TO A POST
// ==========================================
router.put("/:id/comment", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        const newComment = {
            userId: req.body.userId,
            username: req.body.username,
            text: req.body.text
        };
        await post.updateOne({ $push: { comments: newComment } });
        return res.status(200).json({ message: "Comment added successfully! 💬", comment: newComment });
    } catch (err) {
        return res.status(500).json({ error: "Comment error", details: err.message });
    }
});

// ==========================================
// 🗑️ ROUTE 5: DELETE A POST (Post delete karna)
// ==========================================
router.delete("/:id", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ error: "Post nahi mili!" });
        }

        // Check karenge ki kya wahi banda delete kar raha hai jiski post hai?
        if (post.userId === req.body.userId) {
            await post.deleteOne();
            return res.status(200).json({ message: "Post deleted successfully! 🗑️" });
        } else {
            return res.status(403).json({ error: "Aap sirf apni post delete kar sakte hain!" });
        }
    } catch (err) {
        return res.status(500).json({ error: "Delete karne mein error aaya", details: err.message });
    }
});

module.exports = router;