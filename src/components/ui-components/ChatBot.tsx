"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

type Message = {
  role: "user" | "model";
  text: string;
};

type HistoryItem = {
  role: "user" | "model";
  parts: { text: string }[];
};

const MAX_MESSAGES = 10;
const MESSAGE_LIMIT_WINDOW_MS = 24 * 60 * 60 * 1000;
const MESSAGE_COUNT_KEY = "chat_message_count";
const MESSAGE_RESET_KEY = "chat_message_reset_at";

export default function ChatBot() {
  return null;
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleIdx, setBubbleIdx] = useState(0);

  const bubbles = [
    "Looking for something? Ask me!",
    "Need help finding a service?",
    "Ready to start your project?",
  ];

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messageCount, setMessageCount] = useState(0);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && isAuthenticated && !isLoading) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen, isAuthenticated, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const storedName = localStorage.getItem("chat_user_name");
    const storedEmail = localStorage.getItem("chat_user_email");
    const storedCount = localStorage.getItem(MESSAGE_COUNT_KEY);
    const storedResetAt = localStorage.getItem(MESSAGE_RESET_KEY);
    const now = Date.now();

    if (storedResetAt && Number(storedResetAt) > now) {
      setMessageCount(Number(storedCount || "0"));
    } else {
      localStorage.setItem(MESSAGE_COUNT_KEY, "0");
      localStorage.setItem(MESSAGE_RESET_KEY, String(now + MESSAGE_LIMIT_WINDOW_MS));
      setMessageCount(0);
    }

    if (storedName && storedEmail) {
      setUserName(storedName);
      setUserEmail(storedEmail);
      setIsAuthenticated(true);
      if (messages.length === 0) {
        setMessages([{ role: "model", text: `Welcome back, ${storedName}! How can I help you today?` }]);
      }
    } else if (messages.length === 0) {
      setMessages([{ role: "model", text: "Hello! I'm the Concepteur AI assistant. How can I help you today?" }]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;
    let rotateInterval: ReturnType<typeof setInterval>;
    const showTimer = setTimeout(() => {
      setShowBubble(true);
      rotateInterval = setInterval(() => setBubbleIdx((p) => (p + 1) % bubbles.length), 5000);
      hideTimer = setTimeout(() => { clearInterval(rotateInterval); setShowBubble(false); }, 15000);
    }, 20000);
    return () => { clearTimeout(showTimer); clearTimeout(hideTimer); clearInterval(rotateInterval); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) return;
    setIsVerifying(true);
    setTimeout(() => {
      localStorage.setItem("chat_user_name", userName.trim());
      localStorage.setItem("chat_user_email", userEmail.trim());
      setMessages([{ role: "model", text: `Hi ${userName.trim()}! I'm the Concepteur AI assistant. How can I help you today?` }]);
      setIsAuthenticated(true);
      setIsVerifying(false);
    }, 600);
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || messageCount >= MAX_MESSAGES) return;
    const userMsg = input.trim();
    setInput("");
    const storedResetAt = Number(localStorage.getItem(MESSAGE_RESET_KEY) || "0");
    const now = Date.now();
    const currentCount = storedResetAt > now ? messageCount : 0;
    const newCount = currentCount + 1;
    const resetAt = storedResetAt > now ? storedResetAt : now + MESSAGE_LIMIT_WINDOW_MS;
    setMessageCount(newCount);
    localStorage.setItem(MESSAGE_COUNT_KEY, String(newCount));
    localStorage.setItem(MESSAGE_RESET_KEY, String(resetAt));
    const newMessages: Message[] = [...messages, { role: "user", text: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);
    try {
      const historyToSend: HistoryItem[] = newMessages.slice(-5, -1).map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.text }],
      }));
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, history: historyToSend }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch response");
      setMessages((prev) => [...prev, { role: "model", text: data.text }]);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to fetch response";
      setMessages((prev) => [...prev, { role: "model", text: message === "Failed to fetch response" ? "I'm having trouble connecting right now." : message }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .cb-fab { position: fixed; bottom: 28px; right: 28px; z-index: 9998; display: flex; align-items: flex-end; gap: 12px; }
        @media (min-width: 768px) { .cb-fab { bottom: 36px; right: 36px; } }

        .cb-bubble {
          background: #000a25; color: #fff;
          border-radius: 14px 14px 2px 14px;
          padding: 11px 16px; font-size: .82rem; font-weight: 500;
          letter-spacing: -0.01em; max-width: 13rem; line-height: 1.4;
          box-shadow: 0 8px 32px rgba(0,10,37,.18);
          font-family: Satoshi, system-ui, sans-serif;
        }

        .cb-btn {
          width: 54px; height: 54px; border-radius: 50%;
          background: #000a25; color: #fff;
          border: none; cursor: pointer; display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 32px rgba(0,10,37,.22);
          transition: background .2s, transform .2s;
          flex-shrink: 0;
        }
        .cb-btn:hover { background: #0c62fb; transform: scale(1.06); }

        .cb-win {
          position: fixed; bottom: 28px; right: 28px; z-index: 9998;
          width: 380px; max-width: calc(100vw - 24px);
          height: 580px; max-height: 90vh;
          display: flex; flex-direction: column;
          background: #f3f2ef;
          border: 1px solid #dcdad4;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0,10,37,.18);
          font-family: Satoshi, system-ui, sans-serif;
        }
        @media (min-width: 768px) { .cb-win { bottom: 36px; right: 36px; } }

        /* Header */
        .cb-head {
          background: #000a25; color: #fff;
          padding: 16px 20px;
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          flex-shrink: 0;
        }
        .cb-head-left { display: flex; align-items: center; gap: 12px; }
        .cb-head-icon {
          width: 36px; height: 36px; border-radius: 50%;
          background: #deff4d; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .cb-head-name { font-size: .95rem; font-weight: 500; letter-spacing: -0.02em; }
        .cb-head-status { display: flex; align-items: center; gap: 6px; margin-top: 2px; }
        .cb-head-dot { width: 6px; height: 6px; border-radius: 50%; background: #deff4d; }
        .cb-head-online { font-size: .75rem; color: rgba(255,255,255,.6); }
        .cb-close {
          width: 32px; height: 32px; border-radius: 50%;
          background: rgba(255,255,255,.1); border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: #fff; transition: background .2s;
        }
        .cb-close:hover { background: rgba(255,255,255,.2); }

        /* Auth form */
        .cb-auth {
          flex: 1; overflow-y: auto;
          display: flex; flex-direction: column; justify-content: center;
          padding: 32px 24px;
          background: #fff;
        }
        .cb-auth-title {
          font-size: 1.45rem; font-weight: 500; letter-spacing: -0.04em;
          color: #000a25; margin-bottom: 6px; text-align: center;
        }
        .cb-auth-sub { font-size: .88rem; color: #5b6478; text-align: center; margin-bottom: 24px; max-width: 28em; margin-inline: auto; }

        .cb-field { position: relative; margin-bottom: 10px; }
        .cb-field input {
          width: 100%; padding: 22px 16px 8px;
          border: 1px solid #dcdad4; border-radius: 12px;
          background: #f3f2ef; color: #000a25;
          font-size: .9rem; font-family: inherit;
          outline: none; transition: border-color .2s, background .2s;
          appearance: none;
        }
        .cb-field input:focus { border-color: #000a25; background: #fff; }
        .cb-field label {
          position: absolute; left: 16px; top: 50%; transform: translateY(-50%);
          font-size: .88rem; color: #5b6478; pointer-events: none;
          transition: top .18s, font-size .18s, color .18s, transform .18s;
        }
        .cb-field input:focus ~ label,
        .cb-field input:not(:placeholder-shown) ~ label,
        .cb-field input:-webkit-autofill ~ label {
          top: 8px; transform: none; font-size: .72rem; color: #0c62fb;
        }
        .cb-field input:focus ~ label { color: #0c62fb; }
        .cb-field--has-val label { top: 8px; transform: none; font-size: .72rem; }

        .cb-submit {
          margin-top: 6px; width: 100%;
          display: inline-flex; align-items: center; justify-content: center; gap: 10px;
          padding: 14px 24px; border-radius: 999px;
          font-weight: 500; font-size: .92rem;
          border: 2px solid #000a25; background: #000a25; color: #fff;
          cursor: pointer; transition: background .2s, border-color .2s;
          font-family: inherit;
        }
        .cb-submit:hover:not(:disabled) { background: #0c62fb; border-color: #0c62fb; }
        .cb-submit:disabled { background: #dcdad4; border-color: #dcdad4; color: #5b6478; cursor: not-allowed; }
        .cb-submit .arr {
          display: inline-grid; place-items: center;
          width: 20px; height: 20px; border-radius: 50%;
          background: #deff4d; flex-shrink: 0;
        }
        .cb-submit .arr::after {
          content: ""; width: 6px; height: 6px;
          border: solid #000a25; border-width: 2px 2px 0 0;
          transform: rotate(45deg) translate(-1px, 1px);
        }
        .cb-submit:disabled .arr { background: rgba(255,255,255,.3); }
        .cb-submit:disabled .arr::after { border-color: #5b6478; }

        .cb-legal { font-size: .72rem; color: #5b6478; text-align: center; margin-top: 14px; }
        .cb-legal a { color: #0c62fb; text-decoration: underline; }

        /* Messages */
        .cb-msgs { flex: 1; overflow-y: auto; padding: 20px 16px; display: flex; flex-direction: column; gap: 10px; }
        .cb-msg { display: flex; }
        .cb-msg--user { justify-content: flex-end; }
        .cb-msg--model { justify-content: flex-start; }
        .cb-bubble-msg {
          max-width: 82%; padding: 10px 14px;
          font-size: .88rem; line-height: 1.55; word-break: break-word;
          border-radius: 18px;
        }
        .cb-msg--user .cb-bubble-msg {
          background: #000a25; color: #fff;
          border-bottom-right-radius: 4px;
        }
        .cb-msg--model .cb-bubble-msg {
          background: #fff; color: #000a25;
          border: 1px solid #dcdad4;
          border-bottom-left-radius: 4px;
        }
        .cb-typing {
          display: flex; gap: 4px; align-items: center;
          padding: 12px 14px; background: #fff; border: 1px solid #dcdad4;
          border-radius: 18px; border-bottom-left-radius: 4px; width: fit-content;
        }
        .cb-typing span {
          width: 6px; height: 6px; border-radius: 50%; background: #5b6478;
          animation: cb-bounce .9s infinite ease-in-out;
        }
        .cb-typing span:nth-child(2) { animation-delay: .15s; }
        .cb-typing span:nth-child(3) { animation-delay: .3s; }
        @keyframes cb-bounce { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-5px); } }

        /* Input bar */
        .cb-bar {
          padding: 12px 16px 14px; flex-shrink: 0;
          background: #fff; border-top: 1px solid #dcdad4;
        }
        .cb-bar-row { display: flex; align-items: center; gap: 8px; }
        .cb-bar input {
          flex: 1; padding: 11px 14px; border-radius: 999px;
          border: 1px solid #dcdad4; background: #f3f2ef;
          font-size: .88rem; font-family: inherit; color: #000a25;
          outline: none; transition: border-color .2s;
        }
        .cb-bar input:focus { border-color: #000a25; }
        .cb-send {
          width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0;
          background: #000a25; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: background .2s, transform .2s;
        }
        .cb-send:hover:not(:disabled) { background: #0c62fb; transform: scale(1.06); }
        .cb-send:disabled { background: #dcdad4; cursor: not-allowed; }
        .cb-send::after {
          content: ""; width: 8px; height: 8px;
          border: solid #fff; border-width: 2px 2px 0 0;
          transform: rotate(45deg) translate(-1px, 1px);
        }
        .cb-send:disabled::after { border-color: #5b6478; }
        .cb-bar-meta { display: flex; justify-content: space-between; margin-top: 6px; padding-inline: 2px; }
        .cb-bar-meta span { font-size: .7rem; color: #5b6478; }
        .cb-bar-meta .cb-limit-warn { color: #ff4d5f; }
      `}</style>

      {/* Floating button + bubble */}
      <AnimatePresence>
        {!isOpen && (
          <div className="cb-fab">
            <AnimatePresence>
              {showBubble && (
                <motion.div
                  initial={{ opacity: 0, x: 12, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 240, damping: 26 }}
                  className="cb-bubble"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={bubbleIdx}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      style={{ display: "block" }}
                    >
                      {bubbles[bubbleIdx]}
                    </motion.span>
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setIsOpen(true)}
              className="cb-btn"
              aria-label="Open AI Assistant"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                <path d="M12 2 C13 7, 17 11, 22 12 C17 13, 13 17, 12 22 C11 17, 7 13, 2 12 C7 11, 11 7, 12 2 Z" fill="#deff4d"/>
              </svg>
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="cb-win"
          >
            {/* Header */}
            <div className="cb-head">
              <div className="cb-head-left">
                <div className="cb-head-icon">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                    <path d="M12 2 C13 7, 17 11, 22 12 C17 13, 13 17, 12 22 C11 17, 7 13, 2 12 C7 11, 11 7, 12 2 Z" fill="#000a25"/>
                  </svg>
                </div>
                <div>
                  <p className="cb-head-name">Concepteur AI</p>
                  <div className="cb-head-status">
                    <div className="cb-head-dot" />
                    <span className="cb-head-online">Online</span>
                  </div>
                </div>
              </div>
              <button className="cb-close" onClick={() => setIsOpen(false)} aria-label="Close chat">
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
                  <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Auth form */}
            {!isAuthenticated ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="cb-auth">
                <p className="cb-auth-title">Before starting&hellip;</p>
                <p className="cb-auth-sub">Please let us know who we are speaking with to personalise your experience.</p>

                <form onSubmit={handleAuthSubmit}>
                  <div className={`cb-field${userName ? " cb-field--has-val" : ""}`}>
                    <input
                      type="text"
                      id="cb-name"
                      required
                      placeholder=" "
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      disabled={isVerifying}
                      autoComplete="name"
                    />
                    <label htmlFor="cb-name">Your full name *</label>
                  </div>
                  <div className={`cb-field${userEmail ? " cb-field--has-val" : ""}`}>
                    <input
                      type="email"
                      id="cb-email"
                      required
                      placeholder=" "
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      disabled={isVerifying}
                      autoComplete="email"
                    />
                    <label htmlFor="cb-email">Email address *</label>
                  </div>

                  <button
                    type="submit"
                    className="cb-submit"
                    disabled={!userName.trim() || !userEmail.trim() || isVerifying}
                  >
                    {isVerifying ? (
                      <Loader2 style={{ width: 16, height: 16, animation: "spin 1s linear infinite" }} />
                    ) : (
                      <>
                        Start conversation
                        <i className="arr" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>

                <p className="cb-legal">
                  By continuing you agree to our{" "}
                  <a href="/terms-of-service">Terms of Service</a> and{" "}
                  <a href="/privacy-policy">Privacy Policy</a>.
                </p>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
                {/* Messages */}
                <div className="cb-msgs">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`cb-msg cb-msg--${msg.role}`}>
                      <div className="cb-bubble-msg">{msg.text}</div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="cb-msg cb-msg--model">
                      <div className="cb-typing">
                        <span /><span /><span />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="cb-bar">
                  <form onSubmit={handleChatSubmit} className="cb-bar-row">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={messageCount >= MAX_MESSAGES ? "Daily limit reached." : "Ask about our services…"}
                      disabled={isLoading || messageCount >= MAX_MESSAGES}
                    />
                    <button
                      type="submit"
                      className="cb-send"
                      disabled={!input.trim() || isLoading || messageCount >= MAX_MESSAGES}
                      aria-label="Send"
                    />
                  </form>
                  <div className="cb-bar-meta">
                    <span>AI responses may be inaccurate.</span>
                    <span className={messageCount >= MAX_MESSAGES ? "cb-limit-warn" : ""}>
                      {MAX_MESSAGES - messageCount} remaining
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
