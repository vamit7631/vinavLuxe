import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../shared/components/Navbar";
import Footer from "../../../shared/components/Footer";
import { useProducts } from "../../products/services/productQueries";

const SIDEBAR_CATS = [
  { icon: "devices", label: "Electronics" },
  { icon: "apparel", label: "Fashion" },
  { icon: "chair", label: "Home" },
  { icon: "fitness_center", label: "Lifestyle" },
];

export default function CategoryPage() {
  const { data: products, isLoading, isError } = useProducts();
  const [activeCategory, setActiveCategory] = useState("Electronics");
  const [sortBy, setSortBy] = useState("default");

  const filtered = products?.filter((p) =>
    activeCategory === "Electronics"
      ? ["smartphones", "laptops", "tablets"].includes(p.category)
      : true
  ) ?? [];

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "price-asc") return a.price - b.price;
    return 0;
  });

  return (
    <div className="bg-[#f8f9ff] text-[#0b1c30] font-sans min-h-screen">
      <Navbar />

      <main className="max-w-[1280px] mx-auto px-4 md:px-12 py-12 flex gap-6">
        {/* Sidebar */}
        <aside className="hidden md:block w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="text-[13px] font-semibold text-[#565e74] uppercase tracking-widest mb-6">
              Categories
            </h3>
            <nav className="space-y-1">
              {SIDEBAR_CATS.map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => setActiveCategory(cat.label)}
                  className={`flex items-center gap-3 w-full p-2 rounded-lg transition-all text-left ${
                    activeCategory === cat.label
                      ? "text-[#3525cd] font-bold bg-[#dae2fd]"
                      : "text-[#464555] hover:bg-[#d3e4fe]/50"
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="pt-8 border-t border-[#c7c4d8]/10">
            <h3 className="text-[13px] font-semibold text-[#565e74] uppercase tracking-widest mb-6">
              Aura Preferences
            </h3>
            <div className="space-y-4">
              {["Sustainable", "AI Best Rated", "Smart Home Compatible"].map((pref) => (
                <label key={pref} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    defaultChecked={pref === "AI Best Rated"}
                    className="rounded border-[#777587] text-[#3525cd] focus:ring-[#3525cd] w-5 h-5"
                  />
                  <span className="text-[16px] text-[#464555] group-hover:text-[#3525cd] transition-colors">
                    {pref}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex-1">
          {/* Filter / Sort bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
            <div>
              <h1 className="text-[24px] font-medium text-[#0b1c30]">{activeCategory}</h1>
              <p className="text-[16px] text-[#565e74]">
                {sorted.length} Intelligent Recommendations Found
              </p>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-[#e5eeff] border border-[#c7c4d8]/30 rounded-full px-6 py-2.5 pr-12 text-[16px] text-[#464555] focus:ring-[#3525cd] w-full"
                >
                  <option value="default">Sort: Aura Match</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="price-asc">Price: Low to High</option>
                </select>
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-[#565e74] pointer-events-none">
                  expand_more
                </span>
              </div>
              <button className="bg-[#0b1c30] text-white py-2.5 px-6 rounded-full flex items-center gap-2 hover:opacity-90 transition-opacity">
                <span className="material-symbols-outlined text-sm">tune</span>
                <span className="text-[13px] font-semibold">Filters</span>
              </button>
            </div>
          </div>

          {isLoading && <p className="text-[#464555]">Loading products...</p>}
          {isError && <p className="text-red-600">Failed to load products.</p>}

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((product) => (
              <Link
                to={`/products/${product.id}`}
                key={product.id}
                className="group relative bg-white overflow-hidden transition-all duration-500 hover:shadow-2xl rounded-xl"
              >
                {/* Aura scanner line animation */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e5eeff]">
                  <div
                    className="absolute top-0 left-0 w-full h-[2px] z-10"
                    style={{
                      background: "linear-gradient(90deg,transparent,#3525cd,transparent)",
                      animation: "scan 3s ease-in-out infinite",
                    }}
                  />
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <div className="bg-white/70 backdrop-blur-md border border-white/30 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                      <span
                        className="material-symbols-outlined text-[#3525cd] text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        auto_awesome
                      </span>
                      <span className="text-[10px] font-bold text-[#3525cd] uppercase tracking-wider">
                        Aura Score: {Math.floor(85 + Math.random() * 14)}
                      </span>
                    </div>
                  </div>
                  <button
                    className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/50 backdrop-blur-md flex items-center justify-center hover:bg-white transition-colors"
                    onClick={(e) => e.preventDefault()}
                  >
                    <span className="material-symbols-outlined text-[#464555]">favorite</span>
                  </button>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-[18px] font-medium text-[#0b1c30] group-hover:text-[#3525cd] transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <span className="font-bold text-[#0b1c30] ml-2 shrink-0">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-[16px] text-[#565e74] line-clamp-2 mb-4">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#3525cd]/10 text-[#3525cd] px-3 py-1 rounded-full text-[11px] font-bold uppercase capitalize">
                      {product.category}
                    </span>
                    {product.stock < 10 && product.stock > 0 && (
                      <span className="bg-[#dae2fd] text-[#5c647a] px-3 py-1 rounded-full text-[11px] font-bold uppercase">
                        Low Stock
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}

            {/* AI Banner CTA */}
            {sorted.length > 0 && (
              <div className="col-span-full bg-[#3525cd] overflow-hidden rounded-2xl h-64 my-8 flex items-center px-12">
                <div className="max-w-2xl text-white">
                  <h2 className="text-[32px] font-semibold leading-tight mb-4">
                    Can't decide? Let Aura curate your soundscape.
                  </h2>
                  <p className="text-[#dad7ff] text-[18px] mb-6">
                    Describe your lifestyle, and our AI will build a personalized audio profile just for you.
                  </p>
                  <Link
                    to="/assistant"
                    className="bg-white text-[#3525cd] px-8 py-3 rounded-full font-bold hover:bg-[#f8f9ff] transition-colors inline-block"
                  >
                    Start Aura Assessment
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
