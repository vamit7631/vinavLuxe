import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

interface Message {
  role: "ai" | "user";
  text: string;
}

const QUICK_ACTIONS = [
  { icon: "compare_arrows", label: "Compare Items" },
  { icon: "check_circle", label: "Check Compatibility" },
  { icon: "local_shipping", label: "Track Order" },
  { icon: "auto_awesome", label: "Aura Score Details" },
];

const NAV_LINKS = [
  { to: "/", icon: "home", label: "Home" },
  { to: "/assistant", icon: "chat_bubble", label: "AI Assistant" },
  { to: "/categories", icon: "category", label: "Categories" },
  { to: "/orders", icon: "receipt_long", label: "Orders" },
];

const INITIAL_MESSAGES: Message[] = [
  {
    role: "ai",
    text: "Hello! I'm your Aura Assistant. I've analyzed your recent browsing and noticed you're looking for sustainable home office tech. Based on your preferences, I've curated these \"Perfect Match\" options.",
  },
];

const AI_REPLY =
  "The Sonance Pro features a specialized Beryllium driver that maintains 0.05% THD even at peak volumes. Its neural-net audio processing adapts to your acoustic environment in real time. Is there anything specific regarding soundstage or comfort you'd like to explore?";

export default function AIAssistantPage() {
  const location = useLocation();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const text = input.trim();
    if (!text || loading) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: AI_REPLY }]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f8f9ff] text-[#0b1c30] font-sans">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col h-full w-64 bg-[#e5eeff] border-r border-[#c7c4d8]/10 p-4">
        <div className="mb-8">
          <Link to="/" className="text-[24px] font-extrabold text-[#3525cd] tracking-tighter">
            AuraCommerce
          </Link>
        </div>
        <div className="flex items-center gap-3 mb-8 p-3 rounded-xl bg-[#d3e4fe]">
          <div className="w-10 h-10 rounded-full bg-[#4f46e5] flex items-center justify-center text-white">
            <span className="material-symbols-outlined">person</span>
          </div>
          <div>
            <span className="text-[13px] font-bold text-[#0b1c30] block">Welcome Back</span>
            <span className="text-xs text-[#565e74]">AI-Curated for You</span>
          </div>
        </div>
        <nav className="space-y-2 flex-1">
          {NAV_LINKS.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                  active
                    ? "bg-[#dae2fd] text-[#5c647a] font-bold"
                    : "text-[#464555] hover:bg-[#d3e4fe]/50"
                }`}
              >
                <span
                  className="material-symbols-outlined"
                  style={active ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  {link.icon}
                </span>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto pt-4">
          <button className="w-full py-3 px-4 bg-[#213145] text-white font-bold rounded-lg active:scale-95 transition-all">
            Upgrade to Pro
          </button>
        </div>
      </aside>

      {/* Main chat canvas */}
      <main className="flex-1 flex flex-col relative bg-[#f8f9ff] h-full overflow-hidden">
        {/* Top bar */}
        <header className="flex justify-between items-center px-4 md:px-12 py-4 bg-[#f8f9ff]/80 backdrop-blur-xl border-b border-[#c7c4d8]/20 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <h1 className="text-[24px] font-bold text-[#3525cd]">Shopping Assistant</h1>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden md:flex text-[#565e74] text-[13px] font-semibold uppercase tracking-widest items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#3525cd] animate-pulse" />
              AI Agent Active
            </span>
            <div className="flex items-center gap-3">
              <Link to="/cart">
                <span className="material-symbols-outlined text-[#565e74] cursor-pointer hover:text-[#3525cd] transition-colors">
                  shopping_cart
                </span>
              </Link>
            </div>
          </div>
        </header>

        {/* Chat messages */}
        <div className="flex-1 overflow-y-auto px-4 md:px-12 py-8 space-y-8 max-w-4xl mx-auto w-full">
          {messages.map((msg, i) =>
            msg.role === "ai" ? (
              <div key={i} className="flex gap-4 items-start max-w-3xl">
                <div className="w-10 h-10 rounded-full bg-[#3525cd] flex items-center justify-center text-white shrink-0 shadow-lg">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    smart_toy
                  </span>
                </div>
                <div
                  className="p-6 rounded-2xl rounded-tl-none shadow-sm"
                  style={{
                    background: "rgba(255,255,255,0.6)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.3)",
                  }}
                >
                  <p className="text-[18px] text-[#0b1c30] leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ) : (
              <div key={i} className="flex gap-4 items-start flex-row-reverse">
                <div className="w-10 h-10 rounded-full bg-[#dae2fd] flex items-center justify-center text-[#5c647a] shrink-0">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <div
                  className="p-6 rounded-2xl rounded-tr-none shadow-sm"
                  style={{
                    background: "rgba(255,255,255,0.6)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.3)",
                  }}
                >
                  <p className="text-[16px] text-[#0b1c30]">{msg.text}</p>
                </div>
              </div>
            )
          )}
          {loading && (
            <div className="flex gap-4 items-start max-w-3xl">
              <div className="w-10 h-10 rounded-full bg-[#3525cd] flex items-center justify-center text-white shrink-0">
                <span className="material-symbols-outlined animate-spin">sync</span>
              </div>
              <div className="p-4 rounded-2xl rounded-tl-none bg-white/60 border border-white/30">
                <p className="text-[#565e74] text-sm">Aura is thinking...</p>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input area */}
        <div className="px-4 md:px-12 pb-8 pt-4 bg-[#f8f9ff]/80 backdrop-blur-md">
          <div className="max-w-4xl mx-auto space-y-4">
            {/* Quick action chips */}
            <div className="flex flex-wrap gap-2">
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action.label}
                  onClick={() => setInput(action.label)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-[#0b1c30] hover:text-[#3525cd] transition-all flex items-center gap-2"
                  style={{
                    background: "rgba(255,255,255,0.6)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.3)",
                  }}
                >
                  <span className="material-symbols-outlined text-sm">{action.icon}</span>
                  {action.label}
                </button>
              ))}
            </div>
            {/* Input box */}
            <div className="relative flex items-center bg-white rounded-full border border-[#c7c4d8]/20 shadow-lg px-6 py-2">
              <span className="material-symbols-outlined text-[#565e74] mr-4">attach_file</span>
              <input
                className="flex-1 bg-transparent border-none focus:ring-0 text-[#0b1c30] placeholder:text-[#bec6e0] py-4"
                placeholder="Ask your assistant anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
              />
              <div className="flex items-center gap-2">
                <button className="p-2 text-[#565e74] hover:text-[#3525cd] transition-colors">
                  <span className="material-symbols-outlined">mic</span>
                </button>
                <button
                  onClick={send}
                  className="w-10 h-10 rounded-full bg-[#213145] text-white flex items-center justify-center hover:bg-[#3525cd] transition-all shadow-md active:scale-90"
                >
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </div>
            <p className="text-[10px] text-center text-[#565e74] uppercase tracking-widest font-bold">
              Aura AI may provide suggestions based on your personal profile.
            </p>
          </div>
        </div>
      </main>

      {/* Right AI Insights panel */}
      <aside className="hidden lg:flex flex-col w-80 h-full border-l border-[#c7c4d8]/10 p-6 bg-[#eff4ff] overflow-y-auto">
        <h2 className="text-[13px] font-semibold uppercase tracking-widest text-[#565e74] mb-6">
          AI Insights
        </h2>
        <div className="space-y-6">
          {/* Market Context */}
          <div
            className="p-4 rounded-xl"
            style={{
              background: "rgba(255,255,255,0.6)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-[#3525cd] text-sm">analytics</span>
              <span className="font-bold text-sm">Market Context</span>
            </div>
            <p className="text-xs text-[#565e74] leading-relaxed mb-4">
              Current market prices for "Ergonomic Chairs" are trending 12% lower than last month.
              This is an optimal time to buy.
            </p>
            <div className="w-full bg-[#e5eeff] rounded-full h-1">
              <div className="bg-[#3525cd] h-1 rounded-full w-3/4" />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[10px] text-[#565e74]">Demand</span>
              <span className="text-[10px] text-[#3525cd] font-bold">High</span>
            </div>
          </div>

          {/* AI Status */}
          <div className="mt-auto pt-6 border-t border-[#c7c4d8]/20">
            <div className="bg-[#3525cd]/5 rounded-xl p-4 border border-[#3525cd]/10">
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8">
                  <div className="absolute inset-0 bg-[#3525cd]/20 rounded-full animate-ping" />
                  <div className="relative w-8 h-8 rounded-full bg-[#3525cd] flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-xs">bolt</span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-tighter block">
                    System Engine
                  </span>
                  <span className="text-xs text-[#565e74]">Aura Gen-4.5</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
