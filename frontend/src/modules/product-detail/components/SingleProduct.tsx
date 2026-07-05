import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../../../shared/components/Navbar";
import Footer from "../../../shared/components/Footer";
import { useProduct } from "../../products/services/productQueries";
import { useAppDispatch } from "../../../shared/hooks/redux";
import { addToCart } from "../../cart/cartSlice";

const COMPARISON = [
  {
    name: "Soniq X-1",
    subtitle: "Standard Leader",
    match: "84%",
    matchColor: "#3525cd",
    bars: [
      { label: "Sound Clarity", pct: "90%" },
      { label: "Comfort", pct: "75%" },
    ],
    extra: { label: "Battery Life", value: "-12 hours", color: "#ba1a1a" },
    note: "Our AI detected superior low-end response and 25% better clamping force for long sessions compared to this competitor.",
  },
  {
    name: "Vox Aura",
    subtitle: "Budget Alternative",
    match: "62%",
    matchColor: "#565e74",
    bars: [
      { label: "Sound Clarity", pct: "60%" },
      { label: "Comfort", pct: "80%" },
    ],
    extra: { label: "AI Features", value: "Not Supported", color: "#ba1a1a" },
    note: "While more affordable, this option lacks the neural-net audio processing found in the selected product.",
  },
];

export default function SingleProduct() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, isError } = useProduct(id ?? "");
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product) return;
    dispatch(addToCart({ productId: product.id, name: product.name, price: product.price, quantity: 1 }));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (isLoading) return (
    <div className="bg-[#f8f9ff] min-h-screen font-sans">
      <Navbar />
      <p className="p-12 text-[#464555]">Loading product...</p>
    </div>
  );
  if (isError || !product) return (
    <div className="bg-[#f8f9ff] min-h-screen font-sans">
      <Navbar />
      <p className="p-12 text-red-600">Product not found.</p>
    </div>
  );

  return (
    <div className="bg-[#f8f9ff] text-[#0b1c30] font-sans min-h-screen">
      <Navbar />

      <main className="max-w-[1280px] mx-auto px-4 md:px-12 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-[#565e74] flex items-center gap-2">
          <Link to="/" className="hover:text-[#3525cd]">Home</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <Link to="/categories" className="hover:text-[#3525cd] capitalize">{product.category}</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="text-[#0b1c30] font-medium">{product.name}</span>
        </nav>

        {/* Product section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          {/* Image gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div
              className="bg-[#e5eeff] rounded-xl aspect-[4/3] overflow-hidden group relative"
              style={{ position: "relative", overflow: "hidden" }}
            >
              {/* aura-pulse */}
              <div
                className="absolute left-0 w-full h-[2px] z-10 opacity-70"
                style={{
                  background: "linear-gradient(90deg,transparent,#3525cd,transparent)",
                  animation: "aura-scan 4s cubic-bezier(0.4,0,0.2,1) infinite",
                }}
              />
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-6 left-6 flex flex-col gap-3">
                <div
                  className="px-4 py-2 rounded-full flex items-center gap-2"
                  style={{
                    background: "rgba(255,255,255,0.6)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255,255,255,0.3)",
                  }}
                >
                  <span className="w-2 h-2 rounded-full bg-[#3525cd] animate-pulse" />
                  <span className="text-[13px] font-semibold text-[#0b1c30] uppercase tracking-widest">
                    AI Analyzed
                  </span>
                </div>
              </div>
            </div>
            {/* Thumbnail strip */}
            <div className="grid grid-cols-4 gap-4">
              {[product.imageUrl, product.imageUrl, product.imageUrl].map((img, i) => (
                <div
                  key={i}
                  className={`bg-[#e5eeff] rounded-lg aspect-square overflow-hidden cursor-pointer hover:ring-2 ring-[#3525cd] transition-all ${i === 0 ? "ring-2 ring-[#3525cd]" : ""}`}
                >
                  <img src={img} alt={`view-${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="bg-[#e5eeff] rounded-lg aspect-square flex items-center justify-center border-2 border-dashed border-[#c7c4d8] hover:bg-[#dce9ff] transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-[#777587]">play_circle</span>
              </div>
            </div>
          </div>

          {/* Product details */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="mb-4">
              <span className="text-[13px] font-bold text-[#3525cd] uppercase tracking-widest bg-[#3525cd]/10 px-3 py-1 rounded-full capitalize">
                {product.category}
              </span>
            </div>
            <h1 className="text-[48px] font-semibold text-[#0b1c30] mb-2">{product.name}</h1>
            <p className="text-[18px] text-[#565e74] mb-8">{product.description}</p>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[48px] font-semibold text-[#0b1c30]">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Aura chips */}
            <div className="flex flex-wrap gap-2 mb-10">
              {[
                { icon: "auto_awesome", label: "98 Aura Score" },
                { icon: "battery_charging_full", label: "48h Battery" },
                { icon: "spatial_audio", label: "3D Spatial" },
              ].map((chip) => (
                <div
                  key={chip.label}
                  className="px-3 py-1.5 rounded-full flex items-center gap-2"
                  style={{
                    background: "rgba(255,255,255,0.6)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    boxShadow: "0 0 15px rgba(79,70,229,0.1)",
                  }}
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-[#3525cd]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {chip.icon}
                  </span>
                  <span className="text-[13px] font-semibold">{chip.label}</span>
                </div>
              ))}
            </div>

            {/* Stock info */}
            <p className="text-sm text-[#565e74] mb-4">
              {product.stock > 0 ? (
                <span className="text-green-600 font-medium">✓ {product.stock} in stock</span>
              ) : (
                <span className="text-[#ba1a1a] font-medium">Out of stock</span>
              )}
            </p>

            <div className="flex flex-col gap-4">
              <button
                disabled={product.stock === 0}
                onClick={handleAddToCart}
                className="w-full bg-[#0b1c30] text-white py-5 rounded-lg font-bold text-[16px] hover:bg-[#0b1c30]/90 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
              >
                <span className="material-symbols-outlined">shopping_bag</span>
                {added ? "Added to Cart!" : "Add to Cart"}
              </button>
              <button className="w-full border border-[#777587] text-[#0b1c30] py-5 rounded-lg font-bold text-[16px] hover:bg-[#d3e4fe] transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                <span className="material-symbols-outlined">favorite</span>
                Add to Wishlist
              </button>
            </div>

            {/* Tech specs */}
            <div className="mt-12 pt-12 border-t border-[#c7c4d8]/30">
              <h3 className="text-[13px] font-semibold text-[#565e74] uppercase tracking-widest mb-6">
                Technical Specifications
              </h3>
              <div className="grid grid-cols-2 gap-y-4">
                {[
                  { label: "Category", value: product.category },
                  { label: "Stock", value: `${product.stock} units` },
                  { label: "Price", value: `$${product.price.toFixed(2)}` },
                  { label: "Rating", value: "4.5 / 5" },
                ].map((spec) => (
                  <div key={spec.label} className="space-y-1">
                    <span className="text-[13px] font-semibold text-[#777587] block uppercase tracking-widest">
                      {spec.label}
                    </span>
                    <span className="text-[16px] text-[#0b1c30] capitalize">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* AI Comparison */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3525cd]/10 mb-4">
              <span
                className="material-symbols-outlined text-[#3525cd]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                insights
              </span>
              <span className="text-[13px] font-bold text-[#3525cd] uppercase tracking-widest">
                AI Market Pulse
              </span>
            </div>
            <h2 className="text-[48px] font-semibold text-[#0b1c30]">Intelligent Comparison</h2>
            <p className="text-[18px] text-[#565e74] max-w-2xl mx-auto mt-4">
              Our AI engine analyzed 12,000+ data points to see how this product stacks up.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Competitor 1 */}
            {COMPARISON.slice(0, 1).map((c) => (
              <div
                key={c.name}
                className="p-8 rounded-xl border border-[#c7c4d8]/20 relative overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.6)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(199,196,216,0.2)",
                }}
              >
                <div className="mb-6 flex justify-between items-start">
                  <div>
                    <h4 className="text-[24px] font-medium">{c.name}</h4>
                    <span className="text-[13px] text-[#565e74]">{c.subtitle}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[24px] font-bold" style={{ color: c.matchColor }}>{c.match}</span>
                    <span className="block text-[13px] text-[#777587]">Match</span>
                  </div>
                </div>
                <div className="space-y-4">
                  {c.bars.map((b) => (
                    <div key={b.label} className="flex justify-between items-center">
                      <span className="text-[16px]">{b.label}</span>
                      <div className="w-32 h-1.5 bg-[#e5eeff] rounded-full overflow-hidden">
                        <div className="bg-[#3525cd] h-full rounded-full" style={{ width: b.pct }} />
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between items-center font-medium" style={{ color: c.extra.color }}>
                    <span className="text-[16px]">{c.extra.label}</span>
                    <span>{c.extra.value}</span>
                  </div>
                </div>
                <div className="mt-8 p-4 bg-[#3525cd]/5 rounded-lg border border-[#3525cd]/10">
                  <p className="text-[13px] italic text-[#3323cc]">{c.note}</p>
                </div>
              </div>
            ))}

            {/* Featured (current product) */}
            <div className="p-8 rounded-xl bg-[#0b1c30] text-white relative overflow-hidden ring-4 ring-[#3525cd]/20">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#3525cd] rounded-full blur-[64px] opacity-40" />
              <div className="mb-6 flex justify-between items-start relative z-10">
                <div>
                  <h4 className="text-[24px] font-medium text-white line-clamp-1">{product.name}</h4>
                  <span className="text-[13px] text-white/60">Your Selection</span>
                </div>
                <div className="text-right">
                  <span className="text-[24px] font-bold text-[#c3c0ff]">100%</span>
                  <span className="block text-[13px] text-white/60">Ideal</span>
                </div>
              </div>
              <div className="space-y-4 relative z-10">
                {[
                  { label: "Sound Clarity", pct: "98%" },
                  { label: "Comfort", pct: "95%" },
                ].map((b) => (
                  <div key={b.label} className="flex justify-between items-center">
                    <span className="text-[16px]">{b.label}</span>
                    <div className="w-32 h-1.5 bg-white/20 rounded-full overflow-hidden">
                      <div className="bg-[#c3c0ff] h-full rounded-full" style={{ width: b.pct }} />
                    </div>
                  </div>
                ))}
                <div className="flex justify-between items-center text-[#c3c0ff] font-bold">
                  <span className="text-[16px]">Battery Life</span>
                  <span>48 Hours</span>
                </div>
              </div>
              <div className="mt-8 p-4 bg-white/10 rounded-lg border border-white/20 relative z-10">
                <p className="text-[13px] italic text-white/80">
                  "AI analysis suggests this product is a perfect match for your browsing profile."
                </p>
              </div>
            </div>

            {/* Competitor 2 */}
            {COMPARISON.slice(1).map((c) => (
              <div
                key={c.name}
                className="p-8 rounded-xl relative overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.6)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(199,196,216,0.2)",
                }}
              >
                <div className="mb-6 flex justify-between items-start">
                  <div>
                    <h4 className="text-[24px] font-medium">{c.name}</h4>
                    <span className="text-[13px] text-[#565e74]">{c.subtitle}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[24px] font-bold" style={{ color: c.matchColor }}>{c.match}</span>
                    <span className="block text-[13px] text-[#777587]">Match</span>
                  </div>
                </div>
                <div className="space-y-4">
                  {c.bars.map((b) => (
                    <div key={b.label} className="flex justify-between items-center">
                      <span className="text-[16px]">{b.label}</span>
                      <div className="w-32 h-1.5 bg-[#e5eeff] rounded-full overflow-hidden">
                        <div className="bg-[#565e74] h-full rounded-full" style={{ width: b.pct }} />
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between items-center font-medium" style={{ color: c.extra.color }}>
                    <span className="text-[16px]">{c.extra.label}</span>
                    <span>{c.extra.value}</span>
                  </div>
                </div>
                <div className="mt-8 p-4 bg-[#565e74]/5 rounded-lg border border-[#565e74]/10">
                  <p className="text-[13px] italic text-[#565e74]">{c.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        @keyframes aura-scan {
          0% { top: -10%; opacity: 0; }
          30% { opacity: 1; }
          70% { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
