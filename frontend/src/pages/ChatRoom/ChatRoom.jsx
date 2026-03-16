import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, X, HelpCircle, Lightbulb, Search, MessageSquare, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";

const BRAND = {
  green: "#005a32",
  greenLight: "#007a44",
  greenMid: "#e8f5ee",
  greenFaint: "#f0faf4",
  white: "#ffffff",
  border: "#c8e6d0",
  textDark: "#1a2e1f",
  textMuted: "#4a6855",
};

const TIPS = [
  {
    icon: CheckCircle,
    title: "Наведете бренд, модел и година на возилото",
    body: `За да добиете точни одговори наведете ги информациите за возилото.`,
  },
  {
    icon: MessageSquare,
    title: "Јасно поставете го вашето прашање",
    body: `Нведете ги точно критериумите на возилото кои сакате да бидат анализирани/споредени.`,
  },
  {
    icon: Lightbulb,
    title: "Користете Кирилица за најдобри резултати",
    body: "Системот е дизајниран да користи Кирилица, во спротивно резултатите може да видат не соодветни.",
  },
  
];

const EXAMPLE_QUESTIONS = [
  "Колку чини возилото _ во Македонија?",
  "Лоцирај го дефектот преку опис:",
  "Колку би чинела санација на _ дефект?",
  "Колку гориво троши возилото _?",
];

/* -- Help Modal ------------------------------------------- */
function HelpModal({ onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 50,
          backdropFilter: "blur(7px)",
          WebkitBackdropFilter: "blur(7px)",
          background: "rgba(0, 20, 10, 0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <motion.div
          key="panel"
          initial={{ opacity: 0, scale: 0.93, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 18 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: BRAND.white,
            borderRadius: "22px",
            width: "100%",
            maxWidth: "540px",
            overflow: "hidden",
            boxShadow: "0 28px 70px rgba(0, 90, 50, 0.25)",
            border: `1px solid ${BRAND.border}`,
          }}
        >
          {/* Modal header */}
          <div
            style={{
              background: BRAND.green,
              padding: "22px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <HelpCircle size={21} color="rgba(255,255,255,0.9)" strokeWidth={2} />
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "18px",
                  fontWeight: "600",
                  color: BRAND.white,
                }}
              >
                Како да поставите подобри прашања?
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close help"
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                border: "1.5px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.12)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.15s",
                outline: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.26)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
            >
              <X size={16} color={BRAND.white} strokeWidth={2.5} />
            </button>
          </div>

          {/* Modal body */}
          <div style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "14.5px",
                color: BRAND.textMuted,
                margin: 0,
                lineHeight: "1.6",
              }}
            >
              
            </p>

            {TIPS.map(({ icon: Icon, title, body }, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "14px",
                  alignItems: "flex-start",
                  background: BRAND.greenFaint,
                  border: `1px solid ${BRAND.border}`,
                  borderRadius: "14px",
                  padding: "14px 16px",
                }}
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: BRAND.green,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={18} color={BRAND.white} strokeWidth={2} />
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14.5px",
                      fontWeight: "600",
                      color: BRAND.textDark,
                      margin: "0 0 4px",
                    }}
                  >
                    {title}
                  </p>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "13.5px",
                      color: BRAND.textMuted,
                      margin: 0,
                      lineHeight: "1.55",
                    }}
                  >
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* -- Message bubble --------------------------------------- */
function Message({ msg, isUser }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      style={{
        display: "flex",
        flexDirection: isUser ? "row-reverse" : "row",
        gap: "12px",
        alignItems: "flex-end",
        padding: "5px 0",
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          background: isUser ? BRAND.green : BRAND.greenMid,
          border: `1.5px solid ${isUser ? BRAND.greenLight : BRAND.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {isUser ? (
          <User size={18} color={BRAND.white} strokeWidth={2} />
        ) : (
          <Bot size={18} color={BRAND.green} strokeWidth={2} />
        )}
      </div>

      <div
        style={{
          maxWidth: "66%",
          display: "flex",
          flexDirection: "column",
          alignItems: isUser ? "flex-end" : "flex-start",
          gap: "5px",
        }}
      >
        <div
          style={{
            background: isUser ? BRAND.green : BRAND.white,
            color: isUser ? BRAND.white : BRAND.textDark,
            border: isUser ? "none" : `1px solid ${BRAND.border}`,
            borderRadius: isUser ? "20px 20px 4px 20px" : "20px 20px 20px 4px",
            padding: "14px 20px",
            fontSize: "16px",
            lineHeight: "1.65",
            fontFamily: "'DM Sans', sans-serif",
            wordBreak: "break-word",
            boxShadow: isUser
              ? "0 2px 10px rgba(0,90,50,0.2)"
              : "0 1px 4px rgba(0,0,0,0.06)",
          }}
        >
          {msg.text}
        </div>
        <span
          style={{
            fontSize: "12.5px",
            color: BRAND.textMuted,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {format(msg.timestamp, "HH:mm")}
        </span>
      </div>
    </motion.div>
  );
}

/* -- Typing indicator ------------------------------------- */
function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      style={{ display: "flex", alignItems: "flex-end", gap: "12px", padding: "5px 0" }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          background: BRAND.greenMid,
          border: `1.5px solid ${BRAND.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Bot size={18} color={BRAND.green} strokeWidth={2} />
      </div>
      <div
        style={{
          background: BRAND.white,
          border: `1px solid ${BRAND.border}`,
          borderRadius: "20px 20px 20px 4px",
          padding: "15px 22px",
          display: "flex",
          gap: "6px",
          alignItems: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: BRAND.green,
              display: "block",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* -- Main chatroom ---------------------------------------- */
const INITIAL_MESSAGES = [
  {
    id: 1,
    role: "assistant",
    text: "Здраво! Тука сум за да ви помогнам околу прашањата за авто маркетот во Македонија. Како можам да ви помогнам денес?",
    timestamp: new Date(Date.now() - 120000),
  },
];

export default function CarVeritasChatroom() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const simulateResponse = () => {
    const responses = [
      "Great question! I can look up the vehicle's history report including ownership records, accident data, and odometer readings.",
      "I can verify that VIN for you right away. CarVeritas checks over 50 data sources for comprehensive vehicle history.",
      "That's a common concern. Our reports include any flood, fire, or salvage title records available in our database.",
      "Let me pull up the maintenance history for that vehicle. Regular service records are a strong indicator of vehicle health.",
      "I can confirm the mileage accuracy by cross-referencing state DMV records and inspection reports for that vehicle.",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "user", text: trimmed, timestamp: new Date() },
    ]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "assistant", text: simulateResponse(), timestamp: new Date() },
      ]);
    }, 1400 + Math.random() * 700);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600&display=swap"
        rel="stylesheet"
      />

      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}

      {/* Full-page wrapper */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          minHeight: "100vh",
          background: BRAND.greenFaint,
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Chat panel - fills viewport, max 1280px */}
        <div
          style={{
            width: "100%",
            maxWidth: "1280px",
            background: BRAND.white,
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            boxShadow: "0 0 80px rgba(0, 90, 50, 0.09)",
            borderLeft: `1px solid ${BRAND.border}`,
            borderRight: `1px solid ${BRAND.border}`,
          }}
        >
          {/* -- Header -- */}
          <div
            style={{
              background: BRAND.green,
              padding: "22px 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "15px",
                  background: "rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1.5px solid rgba(255,255,255,0.25)",
                }}
              >
                <Bot size={28} color={BRAND.white} strokeWidth={1.8} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "24px",
                    fontWeight: "600",
                    color: BRAND.white,
                    letterSpacing: "0.01em",
                    lineHeight: 1.15,
                  }}
                >
                  CarVeritas
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "22px",
                      height: "22px",
                      background: "rgba(255,255,255,0.22)",
                      borderRadius: "50%",
                      marginLeft: "8px",
                      fontSize: "13px",
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: "700",
                      verticalAlign: "middle",
                      position: "relative",
                      // top: "-1px",
                    }}
                  >
                    ✓
                  </span>
                </div>
               
              </div>
            </div>

            {/* ? Help button */}
            <button
              onClick={() => setShowHelp(true)}
              aria-label="Help - tips for better questions"
              title="Tips for better questions"
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                border: "1.5px solid rgba(255,255,255,0.38)",
                background: "rgba(255,255,255,0.12)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.15s, transform 0.12s",
                outline: "none",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "20px",
                fontWeight: "600",
                color: BRAND.white,
                lineHeight: 1,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.26)";
                e.currentTarget.style.transform = "scale(1.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.12)";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              ?
            </button>
          </div>

          {/* -- Messages -- */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "32px 40px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              background: BRAND.greenFaint,
              scrollbarWidth: "thin",
              scrollbarColor: `${BRAND.border} transparent`,
            }}
          >
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <Message key={msg.id} msg={msg} isUser={msg.role === "user"} />
              ))}
              {typing && <TypingIndicator key="typing" />}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          {/* -- Divider -- */}
          <div style={{ height: "1px", background: BRAND.border, flexShrink: 0 }} />

          {/* Example question chips */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              margin: "14px 0 0",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {EXAMPLE_QUESTIONS.map((q, i) => (
              <button
                key={i}
                onClick={() => setInput(q)}
                style={{
                  background: BRAND.white,
                  border: `1.5px solid ${BRAND.green}`,
                  borderRadius: "20px",
                  padding: "7px 14px",
                  fontSize: "13px",
                  fontFamily: "'DM Sans', sans-serif",
                  color: BRAND.green,
                  cursor: "pointer",
                  lineHeight: "1.4",
                  transition: "background 0.15s, color 0.15s",
                  outline: "none",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = BRAND.green;
                  e.currentTarget.style.color = BRAND.white;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = BRAND.white;
                  e.currentTarget.style.color = BRAND.green;
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* -- Input bar -- */}
          <div
            style={{
              padding: "20px 40px 24px",
              background: BRAND.white,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "12px",
                alignItems: "flex-end",
                background: BRAND.greenFaint,
                borderRadius: "18px",
                border: `1.5px solid ${BRAND.border}`,
                padding: "11px 11px 11px 22px",
                transition: "border-color 0.2s",
              }}
              onFocusCapture={(e) => (e.currentTarget.style.borderColor = BRAND.greenLight)}
              onBlurCapture={(e) => (e.currentTarget.style.borderColor = BRAND.border)}
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Поставете го вашето прашање или искористете еден од шаблоните, притоа наведете дополнителни информации..."
                rows={1}
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  resize: "none",
                  fontSize: "16.5px",
                  lineHeight: "1.55",
                  color: BRAND.textDark,
                  fontFamily: "'DM Sans', sans-serif",
                  overflowY: "auto",
                  maxHeight: "120px",
                  minHeight: "26px",
                  padding: "3px 0",
                }}
                onInput={(e) => {
                  e.target.style.height = "auto";
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
                }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "13px",
                  border: "none",
                  background: input.trim() ? BRAND.green : BRAND.border,
                  cursor: input.trim() ? "pointer" : "default",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "background 0.18s, transform 0.1s",
                  outline: "none",
                }}
                onMouseDown={(e) =>
                  input.trim() && (e.currentTarget.style.transform = "scale(0.92)")
                }
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                aria-label="Send message"
              >
                <Send
                  size={20}
                  color={input.trim() ? BRAND.white : BRAND.textMuted}
                  strokeWidth={2.2}
                />
              </button>
            </div>
            <p
              style={{
                textAlign: "center",
                fontSize: "13px",
                color: BRAND.textMuted,
                margin: "10px 0 0",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Press <kbd style={{ fontFamily: "monospace", fontSize: "12.5px" }}>Enter</kbd> to send
              &nbsp;-&nbsp; Shift + Enter for new line
            </p>
          </div>
        </div>
      </div>
    </>
  );
}