window.onload = () => {
  const recordBtn = document.getElementById('record-btn');
  const stopBtn = document.getElementById('stop-btn');
  const chatBox = document.getElementById('chat-box');

  let recognition;

  // ✅ Voice recognition setup
  if (!('webkitSpeechRecognition' in window)) {
    alert("Speech recognition not supported in this browser. Please use Chrome Desktop.");
  } else {
    recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      console.log("🎙️ Voice recording started");
      recordBtn.disabled = true;
      stopBtn.disabled = false;
    };

    recognition.onerror = (event) => {
      console.error("❌ Recognition error:", event.error);
      stopBtn.disabled = true;
      recordBtn.disabled = false;
    };

    recognition.onend = () => {
      console.log("🛑 Voice recording stopped");
      stopBtn.disabled = true;
      recordBtn.disabled = false;
    };

    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      console.log("📝 Recognized:", transcript);
      await handleUserMessage(transcript);
    };
  }

  // 🎯 Event Listeners
  recordBtn.onclick = () => recognition?.start();
  stopBtn.onclick = () => recognition?.stop();

  // 💬 Handle user message + AI response
  async function handleUserMessage(message) {
    addMessage("🧑‍💼", message);

    try {
      const res = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: message })
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let fullResponse = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        fullResponse += decoder.decode(value, { stream: true });
      }

      let finalText = "";
      try {
        const jsonArray = JSON.parse(fullResponse);
        for (const chunk of jsonArray) {
          const textPart = chunk?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (textPart) finalText += textPart;
        }
      } catch (err) {
        console.warn("⚠️ Could not parse response:", err.message);
      }

      if (finalText.trim()) {
        console.log("🤖 AI Response:", finalText);
        addMessage("🤖", finalText);
        speak(finalText);
      } else {
        console.warn("⚠️ Empty response");
        addMessage("🤖", "Sorry, I didn’t catch that.");
      }

    } catch (error) {
      console.error("❌ Error talking to Gemini:", error);
      addMessage("❌", "Sorry, something went wrong.");
    }
  }

  // 📩 Add message to chat UI
  function addMessage(sender, text) {
    const p = document.createElement('p');
    p.textContent = `${sender} ${text}`;
    chatBox.appendChild(p);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  // 🔊 Text-to-Speech
  function speak(text) {
    if (!text || typeof text !== 'string') return;
    const synth = window.speechSynthesis;
    synth.cancel(); // interrupt previous utterances
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    synth.speak(utterance);
  }
};


