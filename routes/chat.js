
const express = require("express");
const router = express.Router();

const protect = require("../middleware/protect");
const Chat = require("../models/Chat");
const ai = require("../config/ai");

// POST /api/chat - Send a message to AI
router.post("/", protect, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        message: "Please provide a valid message"
      });
    }

    // Save user's message
    await Chat.create({
      user: req.user._id,
      role: "user",
      content: message.trim()
    });

    // Get previous conversation
    const history = await Chat.find({
      user: req.user._id
    }).sort({ createdAt: 1 }).limit(20);

    // Send conversation to AI
    const completion = await ai.chat.completions.create(
      {
        model: process.env.AI_MODEL,
        messages: [
          {
            role: "system",
            content: "You are a helpful School System assistant. Help users understand courses, registration, learning resources and general school information."
          },
          ...history.map((chat) => ({
            role: chat.role,
            content: chat.content
          }))
        ]
      },
      {
        timeout: 30000
      }
    );

    const reply = completion.choices[0].message.content;

    // Save AI response
    await Chat.create({
      user: req.user._id,
      role: "assistant",
      content: reply
    });

    res.status(200).json({
      message: "AI response generated successfully",
      reply
    });

  } catch (error) {
    console.error("AI CHAT ERROR:", error.message);

    res.status(503).json({
      message: "AI service is temporarily unavailable. Please try again later."
    });
  }
});

module.exports = router;

// GET /api/chat/history
router.get("/history", protect, async (req, res) => {
  try {
    const history = await Chat.find({
      user: req.user._id
    }).sort({ createdAt: 1 });

    res.status(200).json({
      count: history.length,
      history
    });

  } catch (error) {
    console.error("CHAT HISTORY ERROR:", error.message);

    res.status(500).json({
      message: "Failed to retrieve chat history"
    });
  }
});

// DELETE /api/chat/history
router.delete("/history", protect, async (req, res) => {
  try {
    await Chat.deleteMany({
      user: req.user._id
    });

    res.status(200).json({
      message: "Chat history deleted successfully"
    });

  } catch (error) {
    console.error("DELETE HISTORY ERROR:", error.message);

    res.status(500).json({
      message: "Failed to delete chat history"
    });
  }
});