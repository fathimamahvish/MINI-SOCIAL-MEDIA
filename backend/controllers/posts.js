const Post = require('../models/post');

const createPost = async (req, res) => {
    try {
        const { user, content } = req.body;
        const post = new Post({ user, content });
        await post.save();
        res.status(201).json(post);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { createPost };
