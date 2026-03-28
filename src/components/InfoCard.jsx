import { SECTION_COLORS } from "../constants/sections";

export default function InfoCard({ section }) {
  const c = SECTION_COLORS[section.color];
  return (
    <div className={`${c.bg} border-l-4 ${c.border} rounded-xl p-4 mb-5`}>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{section.icon}</span>
        <div>
          <p className="text-sm font-bold text-gray-800">{section.title}</p>
          <p className="text-xs text-gray-400">
            Section {section.number} · Learning Focus
          </p>
        </div>
      </div>
      <ul className="mb-3 pl-4 space-y-1">
        {section.focus.map((f, i) => (
          <li
            key={i}
            className="text-xs text-gray-600 leading-relaxed list-disc"
          >
            {f}
          </li>
        ))}
      </ul>
      <div className="bg-white/70 rounded-lg px-3 py-2 text-xs text-gray-600 leading-relaxed">
        <span className={`font-semibold ${c.text}`}>Key idea: </span>
        {section.keyIdea}
      </div>
    </div>
  );
}
