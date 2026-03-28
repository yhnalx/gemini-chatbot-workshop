import { useState } from "react";
import InfoCard from "../../components/InfoCard";
import CodeSnippet from "../../components/CodeSnippet";
import { useGemini } from "../../hooks/useGemini";
import {
  SECTIONS,
  SECTION_COLORS,
  SPARK_SYSTEM_PROMPT,
} from "../../constants/sections";

const section = SECTIONS[3];
const c = SECTION_COLORS[section.color];

const TOOLS = [
  {
    functionDeclarations: [
      {
        name: "get_weather",
        description: "Get the current weather for a given city",
        parameters: {
          type: "OBJECT",
          properties: {
            city: { type: "STRING", description: "The city name" },
          },
          required: ["city"],
        },
      },
      {
        name: "search_study_resources",
        description: "Search for study materials on a topic",
        parameters: {
          type: "OBJECT",
          properties: {
            topic: { type: "STRING", description: "The topic to search for" },
            level: {
              type: "STRING",
              description: "Education level: beginner, intermediate, advanced",
            },
          },
          required: ["topic"],
        },
      },
      {
        name: "set_study_timer",
        description: "Set a study timer for the user",
        parameters: {
          type: "OBJECT",
          properties: {
            minutes: { type: "NUMBER", description: "Duration in minutes" },
            subject: { type: "STRING", description: "What they are studying" },
          },
          required: ["minutes"],
        },
      },
    ],
  },
];

const MOCK_RESULTS = {
  get_weather: (args) => ({
    city: args.city,
    temperature: "29°C",
    condition: "Partly cloudy",
    humidity: "75%",
  }),
  search_study_resources: (args) => ({
    topic: args.topic,
    resources: ["Khan Academy", "YouTube tutorials", "Wikipedia"],
    level: args.level || "beginner",
  }),
  set_study_timer: (args) => ({
    set: true,
    minutes: args.minutes,
    subject: args.subject || "general study",
    message: `Timer set for ${args.minutes} minutes!`,
  }),
};

const LOG_STYLES = {
  user: { bg: "bg-violet-50", text: "text-violet-700", label: "You" },
  "tool-call": {
    bg: "bg-amber-50",
    text: "text-amber-700",
    label: "AI calls function",
  },
  "tool-result": {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    label: "Function returned",
  },
  model: { bg: "bg-gray-50", text: "text-gray-700", label: "Spark" },
  error: { bg: "bg-red-50", text: "text-red-700", label: "Error" },
};

const SUGGESTIONS = [
  "What's the weather in Manila?",
  "Set a 25-minute timer for math",
  "Find study resources for calculus",
];

export default function FunctionCallingPanel({ apiKey }) {
  const [query, setQuery] = useState("What's the weather like in Manila?");
  const [log, setLog] = useState([]);
  const { sendMessage, extractText, extractFunctionCall, loading } =
    useGemini(apiKey);

  const run = async () => {
    const newLog = [];
    const push = (entry) => {
      newLog.push(entry);
      setLog([...newLog]);
    };

    push({ type: "user", text: query });
    try {
      // Step 1 — send with tools
      const data = await sendMessage({
        systemPrompt:
          SPARK_SYSTEM_PROMPT + " Use available tools when relevant.",
        contents: [{ role: "user", parts: [{ text: query }] }],
        tools: TOOLS,
        generationConfig: { temperature: 0.3, maxOutputTokens: 500 },
      });

      const fnCall = extractFunctionCall(data);
      const textReply = extractText(data);

      if (fnCall) {
        const { name, args } = fnCall;
        push({ type: "tool-call", name, args });

        // Step 2 — simulate function execution
        const mockResult = MOCK_RESULTS[name]?.(args) ?? {
          error: "Unknown function",
        };
        push({ type: "tool-result", name, result: mockResult });

        // Step 3 — send result back
        const data2 = await sendMessage({
          systemPrompt: SPARK_SYSTEM_PROMPT,
          contents: [
            { role: "user", parts: [{ text: query }] },
            { role: "model", parts: [{ functionCall: { name, args } }] },
            {
              role: "user",
              parts: [{ functionResponse: { name, response: mockResult } }],
            },
          ],
          generationConfig: { temperature: 0.5, maxOutputTokens: 400 },
        });
        push({ type: "model", text: extractText(data2) });
      } else {
        push({ type: "model", text: textReply });
      }
    } catch (e) {
      push({ type: "error", text: e.message });
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <InfoCard section={section} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Tools & Input */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
              Available Toolset
            </p>
            <div className="space-y-3">
              {[
                { name: "get_weather", desc: "Local climate data" },
                { name: "search_study_resources", desc: "Learning materials" },
                { name: "set_study_timer", desc: "Focus management" },
              ].map((f) => (
                <div key={f.name} className="bg-white border border-slate-100 rounded-xl p-3">
                  <p className="text-xs font-bold text-slate-700 font-mono">{f.name}()</p>
                  <p className="text-[10px] text-slate-400">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <p className="text-xs font-bold text-slate-700 mb-3">Try a prompt:</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setQuery(s)}
                  className="bg-slate-50 border border-slate-100 hover:border-amber-300 hover:bg-amber-50 rounded-lg px-2.5 py-1.5 text-[10px] font-medium text-slate-600 transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-amber-50 focus:border-amber-300 transition-all"
              />
              <button
                onClick={run}
                disabled={loading}
                className={`${c.button} text-white text-sm font-bold px-5 py-3 rounded-2xl disabled:opacity-60 shadow-lg shadow-amber-100 transition-all active:scale-95`}
              >
                {loading ? "..." : "Run"}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Execution Log & Code */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 min-h-[400px] shadow-inner">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
              System Trace
            </p>
            
            {log.length > 0 ? (
              <div className="space-y-4">
                {log.map((entry, i) => {
                  const s = LOG_STYLES[entry.type] || LOG_STYLES.model;
                  return (
                    <div key={i} className={`${s.bg} border border-white rounded-2xl p-4 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                      <div className="flex items-center justify-between mb-2">
                        <p className={`text-[10px] font-black uppercase tracking-widest ${s.text}`}>
                          {entry.type === "tool-call"
                            ? `⚡ Action: ${entry.name}`
                            : entry.type === "tool-result"
                              ? `✅ Data Received`
                              : s.label}
                        </p>
                        <span className="text-[9px] font-bold text-slate-300 tabular-nums">
                          Step {i + 1}
                        </span>
                      </div>
                      
                      {entry.text && (
                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">
                          {entry.text}
                        </p>
                      )}
                      
                      {(entry.args || entry.result) && (
                        <div className="mt-3 bg-black/5 rounded-xl p-3 overflow-hidden">
                          <pre className="text-[11px] text-slate-600 font-mono overflow-x-auto">
                            {JSON.stringify(entry.args || entry.result, null, 2)}
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 opacity-40 py-20">
                <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-amber-400 animate-pulse" />
                <p className="text-sm font-medium italic">Execute a prompt to see tool orchestration</p>
              </div>
            )}
          </div>

          <CodeSnippet
            label="Tool Declaration Syntax"
            code={`const tools = [{
  functionDeclarations: [{
    name: "get_weather",
    parameters: { type: "OBJECT", properties: { city: { type: "STRING" } } }
  }]
}];`}
          />
        </div>
      </div>
    </div>
  );
}
