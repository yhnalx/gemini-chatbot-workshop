import { SECTION_COLORS } from "../constants/sections";

export default function NavItem({ section, active, onClick }) {
  const c = SECTION_COLORS[section.color];
  return (
    <button
      onClick={onClick}
      className={`group flex items-center gap-3.5 w-full px-4 py-3 rounded-2xl text-left transition-all duration-200 ${
        active 
          ? "bg-slate-50 border border-slate-100 shadow-sm" 
          : "hover:bg-slate-50 border border-transparent"
      }`}
    >
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center text-[10px] font-black tracking-tighter transition-all duration-300 ${
          active 
            ? `${c.activeDot} text-white shadow-lg shadow-violet-100 scale-105` 
            : "bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-500"
        }`}
      >
        MOD {section.number}
      </div>
      <div className="flex-1 overflow-hidden">
        <p
          className={`text-sm font-bold truncate tracking-tight transition-colors ${
            active ? "text-slate-900" : "text-slate-500 group-hover:text-slate-700"
          }`}
        >
          {section.title}
        </p>
        <p className={`text-[10px] truncate transition-colors ${
          active ? "text-slate-400" : "text-slate-400 group-hover:text-slate-500"
        }`}>
          {section.subtitle}
        </p>
      </div>
      {active && (
        <div className={`w-1 h-4 rounded-full ${c.activeDot}`} />
      )}
    </button>
  );
}
