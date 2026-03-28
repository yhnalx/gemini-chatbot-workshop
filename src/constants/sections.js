export const GEMINI_API_BASE =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

export const SPARK_SYSTEM_PROMPT =
  "You are Spark, a friendly and enthusiastic study assistant for high school and college students. You explain concepts clearly, use relatable examples, and always encourage curiosity. Keep responses concise and upbeat. When unsure, say so honestly.";

export const SECTIONS = [
  {
    id: "personality",
    number: "I",
    title: "System Instructions",
    subtitle: "Giving the chatbot a personality",
    color: "violet",
    icon: "🧠",
    focus: [
      "How chatbot behavior and rules are defined",
      "Why instructions matter more than individual questions",
    ],
    keyIdea:
      "System instructions act as the chatbot's permanent personality — set once, active always.",
  },
  {
    id: "api",
    number: "II",
    title: "API Loop",
    subtitle: "How the chatbot responds",
    color: "sky",
    icon: "🔄",
    focus: [
      "How messages are sent and returned via Gemini AI",
      "Why an API key is required",
    ],
    keyIdea:
      "Every message follows: Laptop → Cloud (Gemini) → Laptop. The API key authenticates your request.",
  },
  {
    id: "prompting",
    number: "III",
    title: "Prompt Engineering",
    subtitle: "Teaching better responses",
    color: "emerald",
    icon: "✍️",
    focus: [
      "How examples improve chatbot responses",
      "How memory & behavior are controlled through code",
    ],
    keyIdea:
      "Better prompts = better behavior. Few-shot examples and temperature control shape every reply.",
  },
  {
    id: "functions",
    number: "IV",
    title: "Function Calling",
    subtitle: "Creating actions",
    color: "amber",
    icon: "⚡",
    focus: [
      "How chatbots can trigger real actions",
      "How AI calls predefined functions",
    ],
    keyIdea:
      "This demonstrates potential, not mastery. AI can route intent to code — that's transformative.",
  },
];

export const SECTION_COLORS = {
  violet: {
    badge: "bg-violet-100 text-violet-700",
    button: "bg-violet-600 hover:bg-violet-700",
    border: "border-violet-400",
    bg: "bg-violet-50",
    text: "text-violet-700",
    dot: "bg-violet-500",
    activeBg: "bg-violet-50",
    activeText: "text-violet-700",
    activeDot: "bg-violet-500",
  },
  sky: {
    badge: "bg-sky-100 text-sky-700",
    button: "bg-sky-500 hover:bg-sky-600",
    border: "border-sky-400",
    bg: "bg-sky-50",
    text: "text-sky-700",
    dot: "bg-sky-500",
    activeBg: "bg-sky-50",
    activeText: "text-sky-700",
    activeDot: "bg-sky-500",
  },
  emerald: {
    badge: "bg-emerald-100 text-emerald-700",
    button: "bg-emerald-600 hover:bg-emerald-700",
    border: "border-emerald-400",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
    activeBg: "bg-emerald-50",
    activeText: "text-emerald-700",
    activeDot: "bg-emerald-500",
  },
  amber: {
    badge: "bg-amber-100 text-amber-700",
    button: "bg-amber-500 hover:bg-amber-600",
    border: "border-amber-400",
    bg: "bg-amber-50",
    text: "text-amber-700",
    dot: "bg-amber-500",
    activeBg: "bg-amber-50",
    activeText: "text-amber-700",
    activeDot: "bg-amber-500",
  },
};
