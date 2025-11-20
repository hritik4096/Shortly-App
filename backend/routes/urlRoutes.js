import express from "express";
import Url from "../models/Url.js";
import { nanoid } from "nanoid";

const router = express.Router();

// CREATE short URL
router.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;
  const shortId = nanoid(6);

  const newUrl = await Url.create({ originalUrl, shortId });
  res.json(newUrl);
});

// REDIRECT short URL
router.get("/:shortId", async (req, res) => {
  const url = await Url.findOne({ shortId: req.params.shortId });
  if (!url) return res.status(404).json({ message: "URL not found" });

  url.clicks++;
  await url.save();

  res.redirect(url.originalUrl);
});

// GET all URLs
router.get("/api/urls/all", async (req, res) => {
  const urls = await Url.find().sort({ createdAt: -1 });
  res.json(urls);
});

// DELETE URL
router.delete("/api/url/:id", async (req, res) => {
  try {
    const deletedUrl = await Url.findByIdAndDelete(req.params.id);
    if (!deletedUrl) {
      return res.status(404).json({ message: "URL not found" });
    }
    res.json({ message: "URL deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
