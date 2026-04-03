import express from "express";
import { upload } from "../config/cloudinary.js";

const router = express.Router();

// 🔹 Single upload
router.post("/upload", upload.single("file"), (req, res) => {
  try {
    res.json({
      message: "Uploaded successfully",
      url: req.file.path,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Multiple upload
router.post("/upload-multiple", upload.array("images", 5), (req, res) => {
  try {
    const urls = req.files.map(file => file.path);
    res.json({
      message: "Uploaded successfully",
      urls,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;