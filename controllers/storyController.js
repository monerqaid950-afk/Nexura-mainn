import Story from "../models/Story.js";

export const getStories = async (req, res) => {
  try {
    const stories = await Story.find().populate("author", "username").sort({ createdAt: -1 });
    res.json(stories);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stories" });
  }
};

export const createStory = async (req, res) => {
  try {
    const { title, content } = req.body;
    const image = req.file ? `/uploads/stories/${req.file.filename}` : null;
    const author = req.user._id;
    const newStory = await Story.create({ title, content, image, author });
    res.status(201).json(newStory);
  } catch (err) {
    res.status(500).json({ error: "Failed to create story" });
  }
};
