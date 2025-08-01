// server.js – Final Clean Version
// server.js – Final Clean Version
require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // serve frontend

// Gemini API config
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:streamGenerateContent';
const API_KEY = process.env.GEMINI_API_KEY;

// Handle /chat POST requests
app.post('/chat', async (req, res) => {
  try {
    const userText = req.body.text?.trim();
    if (!userText) return res.status(400).send('Empty input.');

    console.log("📥 User said:", userText);

    const response = await axios.post(
      `${GEMINI_API_URL}?key=${API_KEY}`,
      {
        contents: [{ role: "user", parts: [{ text: userText }] }],
        systemInstruction: {
          role: "system",
          parts: [{
            text: "You are Rev, the voice assistant for Revolt Motors. Answer only questions related to Revolt bikes, booking, features, warranty, battery, and support."
          }]
        }
      },
      {
        responseType: 'stream',
        headers: { 'Content-Type': 'application/json' },
      }
    );

    // stream directly to client
    response.data.pipe(res);

  } catch (err) {
    console.error("❌ Gemini Error:", err.message);
    res.status(500).send('Something went wrong with the AI response.');
  }
});

// 404 fallback
app.use((req, res) => {
  res.status(404).send('Route not found.');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🔥 Server running on http://localhost:${PORT}`);
});
