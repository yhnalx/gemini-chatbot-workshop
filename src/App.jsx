import { useState } from "react";
import { SECTIONS, SECTION_COLORS } from "./constants/sections";
import NavItem from "./components/NavItem";
import PersonalityPanel from "./features/personality/PersonalityPanel";
import APILoopPanel from "./features/api-loop/APILoopPanel";
import PromptEngineeringPanel from "./features/prompt-engineering/PromptEngineeringPanel";
import FunctionCallingPanel from "./features/function-calling/FunctionCallingPanel";

const PANELS = {
  personality: PersonalityPanel,
  api: APILoopPanel,
  prompting: PromptEngineeringPanel,
  functions: FunctionCallingPanel,
};

export default function App() {
  const [activeSection, setActiveSection] = useState("personality");
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);

  const current = SECTIONS.find((s) => s.id === activeSection);
  const c = SECTION_COLORS[current.color];
  const ActivePanel = PANELS[activeSection];

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {/* ── Sidebar ── */}
      <aside className="w-64 bg-white border-r border-slate-200/60 flex flex-col flex-shrink-0 shadow-[1px_0_10px_rgba(0,0,0,0.02)]">
        {/* Logo */}
        <div className="px-6 pt-8 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-500 shadow-lg shadow-violet-200 flex items-center justify-center text-lg">
              ✨
            </div>
            <div>
              <p className="text-base font-black text-slate-800 tracking-tight">Gemini Spark</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Workshop</p>
              </div>
            </div>
          </div>
        </div>

        {/* API Key */}
        <div className="px-4 pb-8">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-2.5 px-2">
            Configuration
          </p>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-xs">🔑</span>
            </div>
            <input
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter Gemini API Key"
              className={`w-full pl-9 pr-9 py-2.5 rounded-xl border text-xs font-mono focus:outline-none transition-all duration-200 ${
                apiKey
                  ? "border-emerald-200 bg-emerald-50/30 text-emerald-900 focus:ring-4 focus:ring-emerald-50"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-white focus:ring-4 focus:ring-slate-100"
              }`}
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors text-sm"
            >
              {showKey ? "🙈" : "👁"}
            </button>
          </div>
        </div>

        {/* Nav */}
        <div className="px-3 flex-1 overflow-y-auto">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.1em] px-3 mb-3">
            Navigation
          </p>
          <nav className="space-y-1">
            {SECTIONS.map((s) => (
              <NavItem
                key={s.id}
                section={s}
                active={activeSection === s.id}
                onClick={() => setActiveSection(s.id)}
              />
            ))}
          </nav>
        </div>

        <div className="mt-auto px-6 py-6 border-t border-slate-100">
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p className="text-[10px] font-medium text-slate-500 leading-relaxed italic">
              "AI is the new electricity, and Gemini is the current."
            </p>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-gray-50/50">
        <div className="max-w-[1400px] mx-auto px-6 py-8">
          {/* Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span
                  className={`${c.badge} text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md`}
                >
                  Module {current.number}
                </span>
                <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                  {current.title}
                </h1>
              </div>
              <p className="text-gray-500 max-w-xl">{current.subtitle}</p>
            </div>
            
            <div className="hidden md:block">
              <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${apiKey ? 'bg-emerald-500 animate-pulse' : 'bg-gray-300'}`} />
                <span className="text-xs font-medium text-gray-600">
                  {apiKey ? 'API Connected' : 'Waiting for API Key'}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200/60 shadow-sm p-6 md:p-8 min-h-[calc(100vh-12rem)]">
            <ActivePanel apiKey={apiKey} />
          </div>
        </div>
      </main>
    </div>
  );
}
