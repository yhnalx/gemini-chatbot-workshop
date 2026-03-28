import { useState, useRef, useEffect } from "react";
import InfoCard from "../../components/InfoCard";
import CodeSnippet from "../../components/CodeSnippet";
import ChatBubble from "../../components/ChatBubble";
import { useGemini } from "../../hooks/useGemini";
import {
  SECTIONS,
  SECTION_COLORS,
  SPARK_SYSTEM_PROMPT,
} from "../../constants/sections";

const section = SECTIONS[1];
const c = SECTION_COLORS[section.color];

const INITIAL_MESSAGES = [
  {
    role: "model",
    content: "Hi! I'm Spark 👋 Ask me anything — I'm here to help you learn!",
  },
];

export default function APILoopPanel({ apiKey }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const chatRef = useRef(null);
  const { sendMessage, extractText, loading } = useGemini(apiKey);

  useEffect(() => {
    if (chatRef.current)
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    try {
      const contents = newMsgs
        .filter((_, i) => i > 0)
        .map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.content }],
        }));
      const data = await sendMessage({
        systemPrompt: SPARK_SYSTEM_PROMPT,
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 400 },
      });
      setMessages([...newMsgs, { role: "model", content: extractText(data) }]);
    } catch (e) {
      setMessages([
        ...newMsgs,
        { role: "model", content: "Error: " + e.message },
      ]);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <InfoCard section={section} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left/Main Column: Chat Interface */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col h-[500px]">
            {/* Chat header */}
            <div className="bg-white px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-bold text-slate-700">
                  Spark AI — Active Session
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-md">
                Gemini 1.5 Flash
              </span>
            </div>

            {/* Messages */}
            <div ref={chatRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
              {messages.map((m, i) => (
                <ChatBubble key={i} msg={m} />
              ))}
              {loading && (
                <div className="flex gap-1.5 px-4 py-3 bg-white rounded-2xl w-fit shadow-sm border border-slate-100">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-slate-100">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Ask Spark something about your studies..."
                  className="flex-1 px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-sky-50 focus:border-sky-300 transition-all"
                />
                <button
                  onClick={send}
                  disabled={loading || !input.trim()}
                  className={`${c.button} text-white text-sm font-bold px-6 py-3 rounded-2xl disabled:opacity-50 shadow-lg shadow-sky-100 transition-all active:scale-95`}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Code & Details */}
        <div className="space-y-6">
          <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-5">
            <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-2">
              <span>💡</span> Context Management
            </h4>
            <p className="text-xs text-amber-700/80 leading-relaxed">
              In this panel, we're manually passing the chat history back to the model with every request. This is how "memory" works in LLMs!
            </p>
          </div>

          <CodeSnippet
            label="API loop logic"
            code={`// Full conversation history
const contents = messages.map(m => ({
  role: m.role, // "user" or "model"
  parts: [{ text: m.content }]
}));

// Sent as a single array
const result = await model.generateContent({
  contents
});`}
          />
        </div>
      </div>
    </div>
  );
}
