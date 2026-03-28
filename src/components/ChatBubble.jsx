export default function ChatBubble({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex items-end gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-500 shadow-md shadow-violet-100 flex items-center justify-center text-sm flex-shrink-0 mb-1">
          ✨
        </div>
      )}
      <div
        className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap shadow-sm border ${
          isUser
            ? "bg-violet-600 border-violet-500 text-white rounded-[20px_20px_4px_20px]"
            : "bg-white border-slate-100 text-slate-700 rounded-[20px_20px_20px_4px]"
        }`}
      >
        {msg.content}
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-sm flex-shrink-0 mb-1">
          👤
        </div>
      )}
    </div>
  );
}
