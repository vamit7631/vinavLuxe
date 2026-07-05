import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";

interface ChatMessage {
  id: number;
  from: "ai" | "user";
  text: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 1,
    from: "ai",
    text: "Hello! I'm your Aura Assistant. Ask me about products, shipping, returns, or anything else.",
  },
];

// Mocked responses — swap this for a real API call to your backend / LLM when ready.
function getMockReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("shipping") || q.includes("delivery")) {
    return "Standard shipping takes 3-5 business days. Orders over $50 ship free.";
  }
  if (q.includes("return") || q.includes("refund")) {
    return "You can return any item within 30 days of delivery for a full refund.";
  }
  if (q.includes("track") || q.includes("order")) {
    return "You can track your order from the Orders page once it's been placed.";
  }
  return "Thanks for your question! Our team is refining AI responses — for now, try asking about shipping, returns, or order tracking.";
}

export default function AiAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: ChatMessage = { id: Date.now(), from: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    const question = input;
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: "ai", text: getMockReply(question) },
      ]);
    }, 600);
  };

  const quickActions = [
    { icon: "local_shipping", label: "Track Order" },
    { icon: "check_circle", label: "Return Policy" },
    { icon: "compare_arrows", label: "Compare Items" },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f8f9ff] text-[#0b1c30]">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col h-full w-64 bg-[#e5eeff] border-r border-[#c7c4d8]/10 p-4">
        <Link to="/" className="mb-8 text-[24px] text-[#3525cd] tracking-tighter font-medium">
          AuraCommerce
        </Link>
        <nav className="space-y-2 flex-1">
          <Link
            to="/"
            className="flex items-center gap-3 p-3 rounded-lg text-[#464555] hover:bg-[#d3e4fe]/50 transition-all"
          >
            <span className="material-symbols-outlined">home</span>
            <span>Home</span>
          </Link>
          <Link
            to="/faq"
            className="flex items-center gap-3 p-3 rounded-lg bg-[#dae2fd] text-[#5c647a] font-bold"
          >
            <span className="material-symbols-outlined">chat_bubble</span>
            <span>AI Assistant</span>
          </Link>
          <Link
            to="/category/smartphones"
            className="flex items-center gap-3 p-3 rounded-lg text-[#464555] hover:bg-[#d3e4fe]/50 transition-all"
          >
            <span className="material-symbols-outlined">category</span>
            <span>Categories</span>
          </Link>
          <Link
            to="/cart"
            className="flex items-center gap-3 p-3 rounded-lg text-[#464555] hover:bg-[#d3e4fe]/50 transition-all"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            <span>Cart</span>
          </Link>
        </nav>
      </aside>

      {/* Main chat canvas */}
      <main className="flex-1 flex flex-col relative bg-[#f8f9ff] h-full">
        <header className="flex justify-between items-center px-4 md:px-12 py-4 bg-[#f8f9ff]/80 backdrop-blur-xl border-b border-[#c7c4d8]/20 sticky top-0 z-30">
          <h1 className="text-[24px] text-[#3525cd] font-bold">Shopping Assistant</h1>
          <span className="hidden md:flex text-[#565e74] text-[13px] uppercase tracking-widest items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3525cd] animate-pulse" />
            AI Agent Active
          </span>
        </header>

        <div className="flex-1 overflow-y-auto px-4 md:px-12 py-12 space-y-6 max-w-3xl mx-auto w-full">
          {messages.map((msg) =>
            msg.from === "ai" ? (
              <div key={msg.id} className="flex gap-4 items-start max-w-2xl">
                <div className="w-10 h-10 rounded-full bg-[#3525cd] flex items-center justify-center text-white shrink-0 shadow-lg">
                  <span className="material-symbols-outlined">smart_toy</span>
                </div>
                <div className="bg-white/70 backdrop-blur-md border border-white/30 p-6 rounded-2xl rounded-tl-none shadow-sm">
                  <p className="text-[18px] text-[#0b1c30] leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex gap-4 items-start flex-row-reverse">
                <div className="w-10 h-10 rounded-full bg-[#dae2fd] flex items-center justify-center text-[#5c647a] shrink-0">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <div className="bg-[#4f46e5] p-6 rounded-2xl rounded-tr-none shadow-sm">
                  <p className="text-[16px] text-[#dad7ff]">{msg.text}</p>
                </div>
              </div>
            )
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="px-4 md:px-12 pb-8 pt-4 bg-[#f8f9ff]/80 backdrop-blur-md relative z-20"
        >
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action) => (
                <button
                  type="button"
                  key={action.label}
                  onClick={() => setInput(action.label)}
                  className="px-4 py-2 bg-white/60 backdrop-blur-md border border-white/30 rounded-full text-xs font-bold text-[#0b1c30] hover:bg-[#3525cd]/5 hover:text-[#3525cd] transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">{action.icon}</span>
                  {action.label}
                </button>
              ))}
            </div>

            <div className="relative flex items-center bg-white rounded-full border border-[#c7c4d8]/20 shadow-lg px-6 py-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent border-none focus:ring-0 text-[#0b1c30] placeholder:text-[#bec6e0] py-4"
                placeholder="Ask your assistant anything..."
                type="text"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-full bg-[#213145] text-white flex items-center justify-center hover:bg-[#3525cd] transition-all shadow-md active:scale-90"
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
            <p className="text-[10px] text-center text-[#565e74] uppercase tracking-widest font-bold">
              Aura AI may provide suggestions based on your personal profile.
            </p>
          </div>
        </form>
      </main>
    </div>
  );
}
