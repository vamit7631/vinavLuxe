export default function Footer() {
  return (
    <footer className="w-full py-12 bg-[#eff4ff] border-t border-[#c7c4d8]/10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-4 md:px-12 max-w-[1280px] mx-auto text-center md:text-left">
        <div className="flex flex-col gap-4">
          <div className="text-[24px] font-medium text-[#0b1c30]">AuraCommerce</div>
          <p className="text-[16px] text-[#565e74]">
            Redefining high-end commerce through the lens of artificial intelligence.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h5 className="text-[13px] text-[#0b1c30] uppercase tracking-widest font-semibold">Product</h5>
          <nav className="flex flex-col gap-2">
            {["New Arrivals", "Best Sellers", "Gift Guide", "Collections"].map((l) => (
              <a key={l} className="text-[13px] text-[#565e74] hover:underline cursor-pointer">{l}</a>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          <h5 className="text-[13px] text-[#0b1c30] uppercase tracking-widest font-semibold">Support</h5>
          <nav className="flex flex-col gap-2">
            {["Shipping Info", "Contact Support", "Privacy Policy", "Terms of Service"].map((l) => (
              <a key={l} className="text-[13px] text-[#565e74] hover:underline cursor-pointer">{l}</a>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          <h5 className="text-[13px] text-[#0b1c30] uppercase tracking-widest font-semibold">Newsletter</h5>
          <p className="text-[13px] text-[#565e74]">Receive weekly AI-curated trends.</p>
          <div className="flex">
            <input
              className="bg-white border border-[#c7c4d8]/30 rounded-l-lg px-4 py-2 w-full text-sm focus:ring-1 focus:ring-[#3525cd]"
              placeholder="Email Address"
              type="email"
            />
            <button className="bg-[#0b1c30] text-white px-4 py-2 rounded-r-lg text-sm">Join</button>
          </div>
        </div>
      </div>
      <div className="mt-12 text-center text-[13px] text-[#565e74] border-t border-[#c7c4d8]/10 pt-8">
        © 2024 AuraCommerce AI. Intelligent Minimalism in Motion.
      </div>
    </footer>
  );
}
