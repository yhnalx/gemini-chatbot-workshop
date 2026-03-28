import { useState } from "react";
import InfoCard from "../../components/InfoCard";
import CodeSnippet from "../../components/CodeSnippet";
import { useGemini } from "../../hooks/useGemini";
import {
  SECTIONS,
  SECTION_COLORS,
  SPARK_SYSTEM_PROMPT,
} from "../../constants/sections";

const section = SECTIONS[2];
const c = SECTION_COLORS[section.color];

const FEW_SHOT_EXAMPLES = [
  { role: "user", parts: [{ text: "What is gravity?" }] },
  {
    role: "model",
    parts: [
      {
        text: "Gravity is like an invisible magnet between objects. The more mass something has, the stronger its pull. That's why Earth keeps us on the ground and why planets orbit the sun!",
      },
    ],
  },
  { role: "user", parts: [{ text: "What is electricity?" }] },
  {
    role: "model",
    parts: [
      {
        text: "Electricity is the flow of electrons through a material. Think of it like water flowing through a pipe — voltage is the pressure, current is the flow rate, and resistance is how narrow the pipe is.",
      },
    ],
  },
];

export default function PromptEngineeringPanel({ apiKey }) {
  const [temperature, setTemperature] = useState(0.7);
  const [useFewShot, setUseFewShot] = useState(false);
  const [question, setQuestion] = useState("What is photosynthesis?");
  const [response, setResponse] = useState("");
  const { sendMessage, extractText, loading, error } = useGemini(apiKey);

  const handleTry = async () => {
    try {
      const contents = useFewShot
        ? [...FEW_SHOT_EXAMPLES, { role: "user", parts: [{ text: question }] }]
        : [{ role: "user", parts: [{ text: question }] }];
      const data = await sendMessage({
        systemPrompt: SPARK_SYSTEM_PROMPT,
        contents,
        generationConfig: {
          temperature: parseFloat(temperature),
          maxOutputTokens: 300,
        },
      });
      setResponse(extractText(data));
    } catch (e) {
      setResponse("Error: " + e.message);
    }
  };

  const tempLabel =
    temperature <= 0.3
      ? "Precise"
      : temperature <= 0.6
        ? "Balanced"
        : "Creative";

  return (
    <div className="flex flex-col gap-8">
      <InfoCard section={section} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Controls */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Temperature card */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                <span>🎲</span> Temperature
              </p>
              <div className="flex items-center gap-4 mb-3">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                  className="flex-1 accent-emerald-500"
                />
                <span className="text-sm font-black text-emerald-600 w-8 tabular-nums">
                  {temperature}
                </span>
              </div>
              <div className={`text-[10px] font-bold uppercase tracking-wider ${c.text} mb-2`}>
                {tempLabel} Mode
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Controls randomness: 0 is deterministic, 1 is highly creative.
              </p>
            </div>

            {/* Few-shot card */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                <span>📚</span> Few-Shot
              </p>
              <label className="flex items-center gap-3 cursor-pointer group mb-3">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={useFewShot}
                    onChange={(e) => setUseFewShot(e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-10 h-5 rounded-full transition-colors ${useFewShot ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                  <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${useFewShot ? 'translate-x-5' : ''}`} />
                </div>
                <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                  Enable Examples
                </span>
              </label>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Injects 2 example Q&A pairs to guide the model's response style.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <label className="block text-sm font-bold text-slate-700 mb-3">
              Your Question
            </label>
            <div className="flex gap-2">
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTry()}
                className="flex-1 px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-50 focus:border-emerald-300 transition-all"
                placeholder="Ask anything..."
              />
              <button
                onClick={handleTry}
                disabled={loading}
                className={`${c.button} text-white text-sm font-bold px-6 py-3 rounded-2xl disabled:opacity-60 shadow-lg shadow-emerald-100 transition-all active:scale-95`}
              >
                {loading ? "..." : "Generate"}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Output & Code */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl p-6 min-h-[180px] flex flex-col shadow-xl">
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
              <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
                Gemini Intelligence
              </p>
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-700" />
                <span className="w-2 h-2 rounded-full bg-slate-700" />
                <span className="w-2 h-2 rounded-full bg-slate-700" />
              </div>
            </div>
            
            {(response || error) ? (
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap flex-1">
                {error || response}
              </p>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-600 gap-3 opacity-50">
                <div className="w-8 h-8 rounded-full border-2 border-slate-800 border-dashed animate-[spin_10s_linear_infinite]" />
                <p className="text-xs font-medium italic">Waiting for prompt execution</p>
              </div>
            )}
          </div>

          <CodeSnippet
            label="API Configuration"
            code={`// Combining temperature and few-shot
const result = await model.generateContent({
  contents: [
    ${useFewShot ? "{ role: 'user', parts: [{ text: '...' }] }, // examples\n    " : ""}{ role: 'user', parts: [{ text: '${question}' }] }
  ],
  generationConfig: { 
    temperature: ${temperature} 
  }
});`}
          />
        </div>
      </div>
    </div>
  );
}
