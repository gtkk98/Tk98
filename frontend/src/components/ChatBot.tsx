import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaRobot, FaTimes, FaPaperPlane } from "react-icons/fa";

interface Message {
  role: "user" | "ai";
  content: string;
}

const GREETING =
  "Hey there. I'm Tk98's AI assistant — ready to talk about projects, experience, or anything in between. What's on your mind?";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/$/, "");
const CHAT_API_URL = configuredApiUrl
  ? `${configuredApiUrl}/api/chat`
  : import.meta.env.DEV
    ? "/api/chat"
    : null;

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: GREETING }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const container = messagesContainerRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [isOpen, isLoading, messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setIsLoading(true);

    try {
      if (!CHAT_API_URL) {
        throw new Error("VITE_API_URL is required for deployed chat.");
      }

      const response = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });

      if (!response.ok) throw new Error("Network response was not ok");
      if (!response.body) throw new Error("ReadableStream not supported by response");

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      setMessages(prev => [...prev, { role: "ai", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunkText = decoder.decode(value, { stream: true });
        setMessages(prev => {
          const updatedMessages = [...prev];
          const lastIdx = updatedMessages.length - 1;
          if (lastIdx >= 0 && updatedMessages[lastIdx].role === "ai") {
            updatedMessages[lastIdx] = {
              ...updatedMessages[lastIdx],
              content: updatedMessages[lastIdx].content + chunkText
            };
          }
          return updatedMessages;
        });
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Chat API Error:", error);
      setIsLoading(false);
      setMessages(prev => [
        ...prev,
        {
          role: "ai",
          content: error instanceof Error && error.message.includes("VITE_API_URL")
            ? "Chat isn’t configured on this deployed site yet. Please set its VITE_API_URL to the public backend URL."
            : "Sorry, my servers are currently taking a nap. Please try again later!"
        }
      ]);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full bg-[#0A0A0C] text-[#FF8A00] shadow-2xl shadow-[#FF8A00]/40 border border-[#FF8A00]/30 hover:bg-[#FF8A00] hover:text-[#0A0A0C] transition-all duration-300 z-50 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <FaRobot className="text-2xl" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence mode="popLayout">
        {isOpen && (
          <motion.div
            layoutId="chat-window"
            initial={{ opacity: 0, y: 60, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 h-[28rem] rounded-3xl shadow-2xl shadow-black/40 flex flex-col z-50 overflow-hidden border border-white/10 bg-[#0F0F13]/80 backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10 bg-[#0F0F13]/60 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#FF8A00]/20 flex items-center justify-center text-[#FF8A00] shadow-lg shadow-[#FF8A00]/30 animate-pulse-slow">
                  <FaRobot className="text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-white tracking-tight text-sm">Tk98 AI</h3>
                  <p className="text-xs text-[#9A9A9A] leading-tight">AI/ML Engineer Undergraduate</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsOpen(false)}
                className="text-[#9A9A9A] hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
              >
                <FaTimes />
              </motion.button>
            </div>

            {/* Message Area */}
            <div ref={messagesContainerRef} className="flex-1 min-h-0 overflow-y-auto p-5 space-y-5 bg-[#0A0A0C]/40">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  layoutId={`msg-${idx}`}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: idx * 0.08 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-4 rounded-3xl ${msg.role === 'user'
                    ? 'bg-[#FF8A00] text-[#0A0A0C] rounded-br-none font-medium shadow-lg shadow-[#FF8A00]/40'
                    : 'bg-white/5 border border-white/10 text-white rounded-bl-none font-medium backdrop-blur-sm'
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white/5 border border-white/10 p-4 rounded-3xl rounded-bl-none flex gap-2 font-medium backdrop-blur-sm">
                    <span className="w-2 h-2 rounded-full bg-[#FF8A00] animate-bounce"></span>
                    <span className="w-2 h-2 rounded-full bg-[#FF8A00] animate-bounce" style={{ animationDelay: '0.15s' }}></span>
                    <span className="w-2 h-2 rounded-full bg-[#FF8A00] animate-bounce" style={{ animationDelay: '0.3s' }}></span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input Area */}
            <form onSubmit={sendMessage} className="p-4 border-t border-white/10 bg-[#0A0A0C]/40 backdrop-blur-md flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Tk98..."
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/40 focus:ring-2 focus:ring-[#FF8A00] outline-none transition-all"
                disabled={isLoading}
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isLoading}
                className="p-3 rounded-2xl bg-[#FF8A00] text-[#0A0A0C] font-semibold hover:bg-[#FFB84D] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#FF8A00]/40"
              >
                <FaPaperPlane />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.12); opacity: 0.85; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
