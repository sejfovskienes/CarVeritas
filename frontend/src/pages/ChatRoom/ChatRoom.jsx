import React, { useState, useRef, useEffect } from 'react';
import { Send, User, CheckCircle2 } from 'lucide-react';
import './ChatRoom.css';

const ChatRoom = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Welcome to CarVeritas! How can we assist you today?", sender: "bot", timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };

    setMessages([...messages, newMessage]);
    setInputValue("");

    // Simulate a response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: "Thank you for your message. An agent will be with you shortly.",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      }]);
    }, 1000);
  };

  return (
    <div className="chat-wrapper">
      <div className="chat-container">
        {/* Header */}
        <header className="chat-header">
          <div className="logo-container">
            <h1 className="logo-text">CarVeritas</h1>
            <CheckCircle2 className="logo-check" size={24} />
          </div>
          {/* <p className="header-subtitle">Live Support</p> */}
        </header>

        {/* Messages Layout */}
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message-wrapper ${msg.sender === 'user' ? 'message-user' : 'message-bot'}`}>
              {/* {msg.sender === 'bot' && (
                <div className="avatar-bot">
                  <CheckCircle2 size={18} />
                </div>
              )} */}
              <div className="message-content">
                <p className="message-text">{msg.text}</p>
                {/* <span className="message-time">{msg.timestamp}</span> */}
              </div>
              {msg.sender === 'user' && (
                <div className="avatar-user">
                  <User size={18} />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form className="chat-input-form" onSubmit={handleSendMessage}>
          <input
            type="text"
            className="chat-input"
            placeholder="Type your message here..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button 
            type="submit" 
            className="chat-send-button"
            disabled={!inputValue.trim()}
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatRoom;
