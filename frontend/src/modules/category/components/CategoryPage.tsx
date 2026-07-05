import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProductsByCategory } from "../../products/services/productQueries";

const SIDEBAR_CATEGORIES = [
  { slug: "smartphones", label: "Electronics", icon: "devices" },
  { slug: "mens-shirts", label: "Fashion", icon: "apparel" },
  { slug: "furniture", label: "Home", icon: "chair" },
  { slug: "sports-accessories", label: "Lifestyle", icon: "fitness_center" },
];

export default function CategoryPage() {
  const { category = "smartphones" } = useParams<{ category: string }>();
  const { data: products, isLoading, isError } = useProductsByCategory(category);
  const [sort, setSort] = useState("default");

  const sorted = products
    ? [...products].sort((a, b) => {
        if (sort === "price-asc") return a.price - b.price;
        if (sort === "price-desc") return b.price - a.price;
        return 0;
      })
    : [];

  return (
    <div className="bg-[#f8f9ff] text-[#0b1c30] min-h-screen">
      {/* Header */}
      <header className="w-full top-0 sticky z-50 bg-[#f8f9ff]/80 backdrop-blur-xl border-b border-[#c7c4d8]/20">
        <div className="flex justify-between items-center px-4 md:px-12 py-4 max-w-[1280px] mx-auto">
          <div className="flex items-center gap-12">
            <Link to="/" className="text-2xl font-extrabold text-[#3525cd] tracking-tighter">
              AuraCommerce
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-[16px] text-[#565e74] hover:text-[#3525cd] transition-colors">
                Shop
              </Link>
              <Link
                to={`/category/${category}`}
                className="text-[16px] text-[#3525cd] font-bold border-b-2 border-[#3525cd]"
              >
                Categories
              </Link>
              <Link to="/cart" className="text-[16px] text-[#565e74] hover:text-[#3525cd] transition-colors">
                Wishlist
              </Link>
              <Link to="/faq" className="text-[16px] text-[#565e74] hover:text-[#3525cd] transition-colors">
                FAQ
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/cart" className="material-symbols-outlined text-[#464555] hover:text-[#3525cd] transition-colors p-2">
              shopping_cart
            </Link>
            <Link to="/login" className="material-symbols-outlined text-[#464555] hover:text-[#3525cd] transition-colors p-2">
              person
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-4 md:px-12 py-12 flex gap-6">
        {/* Sidebar */}
        <aside className="hidden md:block w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="text-[13px] text-[#565e74] uppercase tracking-widest mb-6">
              Categories
            </h3>
            <nav className="space-y-1">
              {SIDEBAR_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className={`flex items-center gap-3 w-full p-2 rounded-lg transition-all ${
                    category === cat.slug
                      ? "text-[#3525cd] font-bold bg-[#dae2fd]"
                      : "text-[#464555] hover:bg-[#d3e4fe]/50"
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">{cat.icon}</span>
                  {cat.label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <section className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
            <div>
              <h1 className="text-[24px] font-medium text-[#0b1c30] capitalize">
                {category.replace(/-/g, " ")}
              </h1>
              <p className="text-[#565e74]">
                {products ? `${products.length} products found` : "Loading..."}
              </p>
            </div>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-[#e5eeff] border border-[#c7c4d8]/30 rounded-full px-6 py-2.5 pr-12 text-[16px] font-medium text-[#464555] focus:ring-[#3525cd] focus:border-[#3525cd]"
              >
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-[#565e74] pointer-events-none">
                expand_more
              </span>
            </div>
          </div>

          {isLoading && <p className="text-[#464555]">Loading products...</p>}
          {isError && <p className="text-red-600">Failed to load this category.</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((product) => (
              <Link
                to={`/products/${product.id}`}
                key={product.id}
                className="group relative bg-white overflow-hidden transition-all duration-500 hover:shadow-2xl rounded-xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e5eeff]">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={product.imageUrl}
                    alt={product.name}
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-[18px] text-[#0b1c30] group-hover:text-[#3525cd] transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <span className="font-bold text-[#0b1c30]">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-[#565e74] line-clamp-2 mb-4">
                    {product.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
