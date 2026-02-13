import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/explain", async (req, res) => {
  try {
    const { title, content, language } = req.body;

    const prompt = `
    Explain the following academic material in a simple and clear way.
    Language: ${language}
    Title: ${title}
    Content: ${content}
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    res.json({
      explanation: response.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI explanation failed" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
