import { useState } from "react";
import InfoCard from "../../components/InfoCard";
import CodeSnippet from "../../components/CodeSnippet";
import { useGemini } from "../../hooks/useGemini";
import { SECTIONS, SECTION_COLORS } from "../../constants/sections";

const section = SECTIONS[0];
const c = SECTION_COLORS[section.color];

const DEFAULT_PROMPT =
  "You are Spark, a friendly and enthusiastic study assistant for high school and college students. You explain concepts clearly, use relatable examples, and always encourage curiosity. Keep responses concise and upbeat. When unsure, say so honestly.";

export default function PersonalityPanel({ apiKey }) {
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_PROMPT);
  const [testMsg, setTestMsg] = useState(
    "Can you help me understand what a function is in programming?",
  );
  const [response, setResponse] = useState("");
  const { sendMessage, extractText, loading, error } = useGemini(apiKey);

  const handleTest = async () => {
    try {
      const data = await sendMessage({
        systemPrompt,
        contents: [{ role: "user", parts: [{ text: testMsg }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 300 },
      });
      setResponse(extractText(data));
    } catch (e) {
      setResponse("Error: " + e.message);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <InfoCard section={section} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Configuration */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>🎭</span> System Instruction
            </label>
            <p className="text-xs text-slate-500 mb-3 leading-relaxed">
              Define Spark's personality, tone, and boundaries. This is the "soul" of your chatbot.
            </p>
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm leading-relaxed resize-y focus:outline-none focus:ring-4 focus:ring-violet-50 focus:border-violet-300 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>💬</span> Test Message
            </label>
            <div className="flex gap-2">
              <input
                value={testMsg}
                onChange={(e) => setTestMsg(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTest()}
                placeholder="Ask something to test the personality..."
                className="flex-1 px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-violet-50 focus:border-violet-300 transition-all"
              />
              <button
                onClick={handleTest}
                disabled={loading}
                className={`${c.button} text-white text-sm font-bold px-6 py-3 rounded-2xl disabled:opacity-60 shadow-lg shadow-violet-100 transition-all active:scale-95`}
              >
                {loading ? "..." : "Test"}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Result & Code */}
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 min-h-[200px] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <p className={`text-[10px] font-black uppercase tracking-widest ${c.text}`}>
                Spark's Response
              </p>
              {loading && <div className="w-4 h-4 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />}
            </div>
            
            {(response || error) ? (
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap flex-1">
                {error || response}
              </p>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-2 opacity-50">
                <span className="text-2xl">✨</span>
                <p className="text-xs font-medium italic">Response will appear here</p>
              </div>
            )}
          </div>

          <CodeSnippet
            label="Implementation details"
            code={`// system_instruction defines the chatbot's personality
const model = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash",
  systemInstruction: "${systemPrompt.substring(0, 30)}..."
});

const result = await model.generateContent("${testMsg}");`}
          />
        </div>
      </div>
    </div>
  );
}
