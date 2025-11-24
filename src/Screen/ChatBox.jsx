import React, { useState, useEffect, useRef } from "react";
import "./ChatBox.css";
import { FiArrowLeft, FiSend } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { IoIosArrowRoundBack } from "react-icons/io";
import { IoSend } from "react-icons/io5";
import { FaCalendarDays } from "react-icons/fa6";

export default function Chat() {
  const Navigate = useNavigate();

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("chatMessages");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // backfill id and read for older messages
        return parsed.map((m, i) => ({
          id: m.id || Date.now() + i,
          sender: m.sender,
          text: m.text,
          time: m.time,
          read: m.read || false,
        }));
      } catch (e) {
        return [];
      }
    }

    return [
      {
        id: Date.now(),
        sender: "assistant",
        text: "Hello! I am your virtual assistant. How can I help you today?",
        time: "10:30 AM",
        read: true,
      },
    ];
  });

  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  // Generate dynamic assistant response
  const getAssistantResponse = () => {
    const responses = [
      "Noted! I will get back to you shortly.",
      "Thanks for that! Let me look into it.",
      "Got it! I'm working on that for you.",
      "Perfect! I'll assist you with this.",
      "Understood! Processing your request now.",
      "Great! I'm on it. Will update soon.",
      "Thanks for reaching out! I'm here to help.",
      "Absolutely! Let me handle that for you.",
      "I've received your message. Looking into it!",
      "Sure thing! Let me help you with that.",
      "Thank you! I'm getting details for you.",
      "Got your message! Checking on this now.",
      "Perfect! I'll look into that right away.",
      "Thanks! I'm preparing the information.",
      "Understood your request. Let me assist!",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  // Simple contextual AI reply generator (no external API)
  const getAIAssistantResponse = (userText) => {
    const txt = (userText || "").toLowerCase();

    if (txt.includes("appoint") || txt.includes("book")) {
      return "I can help schedule an appointment. When would you like to come?";
    }

    if (txt.includes("time") || txt.includes("available")) {
      return "Available slots today: 10:00 AM, 2:00 PM, and 4:00 PM. Which one works for you?";
    }

    if (
      txt.includes("open") ||
      txt.includes("clinic") ||
      txt.includes("tomorrow")
    ) {
      return "Yes — the clinic is open tomorrow from 9:00 AM to 5:00 PM. Would you like to book a slot?";
    }

    if (txt.includes("price") || txt.includes("fee") || txt.includes("cost")) {
      return "The consultation fee is $50. Would you like to proceed with booking?";
    }

    if (txt.includes("hello") || txt.includes("hi") || txt.includes("hey")) {
      return "Hi there! How can I assist you today?";
    }

    // fallback to varied generic responses
    return getAssistantResponse();
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const msgId = Date.now();
    const newMsg = {
      id: msgId,
      sender: "user",
      text: input,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      read: false,
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    // Assistant reply (contextual). When assistant replies we mark the user message as read.
    setTimeout(() => {
      const aiText = getAIAssistantResponse(input);
      setMessages((prev) => {
        // mark the user message as read
        const updated = prev.map((m) =>
          m.id === msgId ? { ...m, read: true } : m
        );
        // add assistant message
        return [
          ...updated,
          {
            id: Date.now() + 1,
            sender: "assistant",
            text: aiText,
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            }),
            read: true,
          },
        ];
      });
    }, 800);
  };

  const handleSuggestionClick = (text) => {
    setInput(text);
  };

  const handleNavigate = () => {
    Navigate("/myappointments");
  };

  return (
    <div className="chat-wrapper">
      {/* Header */}
      <div className="chat-header">
        <div className="left">
          <div className="avatar-container">
            <div
              className="avatar assistant-avatar"
              style={{
                backgroundImage:
                  'url("https://cdn-icons-png.flaticon.com/512/4712/4712107.png")',
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
            <div className="online-indicator"></div>
          </div>
          <div className="assistant-info">
            <span className="assistant-name">Assistant</span>
            <span className="online-status">Online</span>
          </div>
        </div>
        <div className="right">
          <button className="appointment-cancel">
            <IoIosArrowRoundBack />
            Back
          </button>
          <button className="appointment-btn" onClick={handleNavigate}>
            <FaCalendarDays /> View Appointment
          </button>
        </div>
      </div>

      {/* Chat Body */}
      <div className="chat-body">
        {messages.map((msg, index) => (
          <div key={index} className={`msg ${msg.sender}-msg`}>
            {msg.sender === "assistant" && (
              <div className="avatar assistant-avatar"></div>
            )}

            <div>
              <div
                className={`bubble ${
                  msg.sender === "user" ? "user-bubble" : ""
                }`}
              >
                {msg.text}
              </div>
              <div className="time-row">
                <span
                  className={`time ${msg.sender === "user" ? "user-time" : ""}`}
                >
                  {msg.time}
                </span>
                {msg.sender === "user" && (
                  <span className={`read-receipt ${msg.read ? "read" : ""}`}>
                    {/* {msg.read ? "✓✓" : "✓"} */}
                  </span>
                )}
              </div>
            </div>

            {msg.sender === "user" && (
              <div className="avatar user-avatar"></div>
            )}
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      {/* Suggestions */}
      <div className="suggestions">
        <button
          onClick={() => handleSuggestionClick("Want to book appointment")}
        >
          Want to book appointment
        </button>
        <button onClick={() => handleSuggestionClick("Available time today")}>
          Available time today
        </button>
        <button
          onClick={() => handleSuggestionClick("Is clinic open tomorrow?")}
        >
          Is clinic open tomorrow?
        </button>
      </div>

      {/* Input */}
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button className="send-btn" onClick={handleSend}>
          <IoSend size={18} />
        </button>
      </div>
    </div>
  );
}
