# ⚡ Rev Voice AI Assistant

A real-time, voice-controlled AI assistant built to demonstrate next-generation user interaction using natural language. This project is specifically tailored for Revolt Motors, enabling seamless voice conversations and rapid, context-aware AI responses.

---

## 🔍 Overview

Rev Voice AI Assistant empowers users to interact naturally through speech. Built with a lightweight yet powerful stack, it combines the **Web Speech API**, **Google Gemini 1.5 Flash**, and **Node.js** to deliver an intuitive and responsive experience — perfect for showcasing smart, human-like interactions in real-time.

This project was developed for Rattan India’s Innovation Challenge to demonstrate advanced speech-AI integration with product-specific intelligence and real-world usability.

---

## ✨ Features

- 🎙️ **Voice Recognition**  
  Understands and transcribes user speech using browser-native capabilities (Web Speech API).

- ⚡ **Gemini 1.5 Flash AI Integration**  
  Connects to Google’s powerful AI model for fast, accurate, and natural language understanding.

- 🛑 **Mid-Response Interruption**  
  Users can interrupt AI while it is responding — mimicking real human conversations.

- 🔊 **AI Text-to-Speech**  
  AI responses are read out loud to the user using Speech Synthesis API.

- 🎨 **Beautiful Frontend Interface**  
  A stylish and responsive UI with modern fonts, animated elements, and an engaging user experience.

- 🧠 **Domain-Specific Intelligence**  
  Specifically trained prompts for Revolt Motors — battery, warranty, features, pricing, and customer support.

---

## 🧪 Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript  
- **Speech Recognition:** Web Speech API  
- **AI Model:** Google Gemini 1.5 Flash (streamed response)  
- **Backend:** Node.js with Express  
- **Voice Output:** Speech Synthesis API  

---

## 📁 Project Structure
Rev-Voice-AI/
├── public/
│ ├── index.html
│ ├── style.css
│ └── script.js
├── server.js
├── .env
└── README.md

---

## ⚙️ Setup Instructions

1. **Clone this Repository**  
   Open your terminal and run:  
   `git clone <your-repo>`

2. **Navigate to the Project Folder**  
   `cd Rev-Voice-AI`

3. **Install Dependencies**  
   `npm install`

4. **Configure Environment Variables**  
   Create a `.env` file and add your Gemini API Key:  

[GEMINI_API_KEY=your_api_key_here]

5. **Run the Server**  
`node server.js`

6. **Open in Browser**  
Visit `http://localhost:3000` in Chrome (desktop only — speech API is Chrome-specific).

---

## 🧑‍🏫 Usage Guide

- Click the 🎙️ **Talk** button to start speaking.
- Your voice will be transcribed and sent to the Gemini AI.
- The AI will generate a response and speak it back to you.
- Click 🛑 **Stop** anytime to interrupt mid-response.
- Observe the chat-like interface for full conversation history.

---

## 🎯 Objectives Achieved

- ✅ Built a real-time, interactive voice AI system
- ✅ Integrated Google Gemini 1.5 Flash with streaming capability
- ✅ Enabled full-duplex speech interaction with stop/resume control
- ✅ Delivered a responsive, elegant UI aligned with product theme
- ✅ Aligned AI behavior to Revolt Motors context and queries

---

## 🧑‍💻 Author

**Rohit Kumar Rai**  
Built with purpose, precision, and passion for innovation and human-centered design.

---

## 📜 License

This project is open-source and developed solely for educational, demo, and innovation challenge purposes. All rights reserved to the original author.

---
