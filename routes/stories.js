import express from "express";
import { getStories, createStory } from "../controllers/storyController.js";
import multer from "multer";
import path from "path";
import { verifyToken } from "../middlewares/auth.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/uploads/stories"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

router.get("/", getStories);
router.post("/", verifyToken, upload.single("image"), createStory);

export default router;
