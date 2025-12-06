import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import { GoogleGenAI } from "@google/genai";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// **Set your default Gemini model here:**
const GEMINI_MODEL = "gemini-2.5-flash";

app.use(express.json());

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`GEMINI API Server ready on http://localhost:${PORT}`)
);

app.post("/generate-text", async (req, res) => {
  const { prompt, model = GEMINI_MODEL } = req.body;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    res.status(200).json({ result: response.text });
  } catch (error) {
    console.error("Error generating text:", error);
    res
      .status(500)
      .json({ message: "Failed to generate text: " + error.message });
  }
});

app.post("/generate-from-image", upload.single("image"), async (req, res) => {
  const { prompt = "Describe the image", model = GEMINI_MODEL } = req.body;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ error: "Image file is required" });
  }

  const base64Image = file.buffer.toString("base64");
  const fileMimeType = file.mimetype;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        { text: prompt, type: "text" },
        {
          inlineData: {
            data: base64Image,
            mimeType: fileMimeType,
          },
        },
      ],
    });

    res.status(200).json({ result: response.text });
  } catch (error) {
    console.error("Error generating image:", error);

    res
      .status(500)
      .json({ message: "Failed to generate from image: " + error.message });
  }
});

app.post(
  "/generate-from-document",
  upload.single("document"),
  async (req, res) => {
    const { prompt = "Summarize the document", model = GEMINI_MODEL } =
      req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: "Document file is required" });
    }

    const base64Document = file.buffer.toString("base64");
    const fileMimeType = file.mimetype;

    try {
      const response = await ai.models.generateContent({
        model,
        contents: [
          {
            text: prompt,
            type: "text",
          },
          {
            inlineData: {
              data: base64Document,
              mimeType: fileMimeType,
            },
          },
        ],
      });

      res.status(200).json({ result: response.text });
    } catch (error) {
      console.error("Error generating from document:", error);

      res.status(500).json({
        message: "Failed to generate from document: " + error.message,
      });
    }
  }
);

app.post("/generate-from-audio", upload.single("audio"), async (req, res) => {
  const { prompt = "Transcribe the audio", model = GEMINI_MODEL } = req.body;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ error: "Audio file is required" });
  }

  const base64Audio = file.buffer.toString("base64");
  const fileMimeType = file.mimetype;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        { text: prompt, type: "text" },
        {
          inlineData: {
            data: base64Audio,
            mimeType: fileMimeType,
          },
        },
      ],
    });

    res.status(200).json({ result: response.text });
  } catch (error) {
    console.error("Error generating from audio:", error);

    res
      .status(500)
      .json({ message: "Failed to generate from audio: " + error.message });
  }
});
