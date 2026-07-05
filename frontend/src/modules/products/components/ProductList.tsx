import { Link } from "react-router-dom";
import { useProducts } from "../services/productQueries";
import Navbar from "../../../shared/components/Navbar";
import Footer from "../../../shared/components/Footer";

// AuraCommerce home page / product list.
// Static hero + category sections are kept as-is from the design;
// the "Most Selling Products" grid below is wired to live API data.

const CATEGORIES = [
  {
    label: "Future Ready",
    name: "Electronics",
    span: "md:col-span-8",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDvlyxEaPrx8kG9pZaLYFHuqZ0K__K4MNDrIQH1jas0KObglCJiQpewplF0Cpj7g4Rnl0gwxbw4L0gPYbpzBUbzAS3PHZLaxA1FVD-O-oJIeTAk2r-JEZ1BJb-z0RdVnycxdE29Q5hArL9YVtqGdC57PjmTqPXoK6ceKqBM0wyW74X0FsoWgNp514yJ8lz9zpktD3436zCoYQW63jE7OCVlVh5CrGSrjE82M8QWdkGMR5bMpVVRh9UiL4nhBZQTyFknXKkVdhEm980",
  },
  {
    label: "Style Intelligence",
    name: "Fashion",
    span: "md:col-span-4",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCqQAiEOwATvRs7Ult71p24APW2PsS4FgF7VB2XKUgCMZx06J-EZ8ylf8lcJwQDUGh0Ow3N7-0NBw6G2DrMNE-9bOfXY_PbiqYSBYCtqD9TvS3_4eBD610A-17XaEO4iQlo1yVquueY4WYEYV3k6vXPLR77OGGuYax_6DjfXQl38VvMpSYxYNfWXoJrDzr2pa8yNrP2OgqEN4-Vi_UNmhg1HAm7gw6GQOI99yrkO239ldKArmlLG9KOGFZYq3z28KnmOJzhK4t24GQ",
  },
];

const SUB_CATEGORIES = [
  {
    label: "Aura Health",
    name: "Beauty & Wellness",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDQrHBNdwSMKiZMz_tHEyQf6n-9SuOkJCnudEBqcxzOpTAe9_E6wr-UimhGWWTSF4JU7euCOh8Nba8Lzq63yY8QMb3Mame8yKwEuvaibjmVc9mNStxMdNgl1rvZ_dVh6Ph_l9M4hl8uxqFSQGzdqwmUCiHTtGEkLsTK008UJLao1w6E_0uyaMlKV7jpZTBaY9j3qCNnp8QGqPG5bvx7_GLBmY9211pKHrDueCO8rbgC6DlGoaErHgAbqirkxoi3rLU_snAkDrJCWQM",
  },
  {
    label: "Flow State",
    name: "Smart Office",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD9c7VoUIONHDDfjg268CojDl8rIG3gswv9wqfbPtkPJY53p-j-liuTDAkfeBN5HB8gzMBi5UjJafjcN8A-zr4xAQaz2cwz_z5WGJJrQMR9vypWd6WV_O-AY4DEK79MTUWU8pNiNEC_sdr9fh7ZF2ZvmL5akpNgjVymLfqcz27nkf4VSG4eireKUFWO2jtAav03EsCuM7VSRsOe2KqytmJaVKo9gUOJKa6-DVBXK4JgcXHy1TMDfPNPCueR8M4T2fO3Y0CBRh-BOS8",
  },
  {
    label: "Precision Path",
    name: "Outdoor Gear",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAv32IMgWc5FHS97dmlqLzIR_Ix24dFolF2uXmds3HpxeNNnE-bfBnzKRoNlyTRg-VAwijkAuCDPtfsELPe-Xx0YnJDlbGh_hVP1pZLNH8nCLQYR5kATXLafMQFgMeB8VrcQPqwhVURORF38z_mBuQBHJKCrR7UOLDoSzlftAgm9koEV5xJzSk_OLwy1nMzrpaIOzNuU05J8cVNeMOg0pGhfw4JrkVoAD6r-nu64qZjh6HwP2C_HSQN-H_IAGBNTVPdTApoLY5zugg",
  },
];

export default function ProductList() {
  const { data: products, isLoading, isError } = useProducts();

  return (
    <div className="bg-[#f8f9ff] text-[#0b1c30] font-sans">
      <Navbar />

      <main>
        {/* Curated Ecosystems */}
        <section className="py-24 bg-[#e5eeff]">
          <div className="px-4 md:px-12 max-w-[1280px] mx-auto">
            <div className="mb-16 flex justify-between items-end">
              <div className="space-y-2">
                <h2 className="text-[24px] font-medium text-[#0b1c30]">
                  Curated Ecosystems
                </h2>
                <p className="text-[16px] text-[#464555]">
                  Intelligently categorized for seamless discovery.
                </p>
              </div>
              <a className="text-[13px] font-semibold text-[#3525cd] flex items-center gap-2 group cursor-pointer">
                Explore All
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px] mb-6">
              {CATEGORIES.map((cat) => (
                <div
                  key={cat.name}
                  className={`${cat.span} group relative overflow-hidden rounded-3xl bg-white border border-[#c7c4d8]/10 min-h-[300px]`}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${cat.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c30]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 text-white">
                    <span className="text-[13px] tracking-widest opacity-80 uppercase">
                      {cat.label}
                    </span>
                    <h3 className="text-[24px] mt-1">{cat.name}</h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[400px]">
              {SUB_CATEGORIES.map((cat) => (
                <div
                  key={cat.name}
                  className="md:col-span-4 group relative overflow-hidden rounded-3xl bg-white border border-[#c7c4d8]/10 min-h-[300px]"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${cat.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c30]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 text-white">
                    <span className="text-[13px] tracking-widest opacity-80 uppercase">
                      {cat.label}
                    </span>
                    <h3 className="text-[24px] mt-1">{cat.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Most Selling Products — live data */}
        <section className="py-24 bg-[#f8f9ff]">
          <div className="px-4 md:px-12 max-w-[1280px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
              <div className="space-y-2">
                <h2 className="text-[24px] font-medium text-[#0b1c30]">
                  Most Selling Products
                </h2>
                <p className="text-[16px] text-[#464555]">
                  The items defining contemporary lifestyle this month.
                </p>
              </div>
            </div>

            {isLoading && <p className="text-[#464555]">Loading products...</p>}
            {isError && (
              <p className="text-red-600">Failed to load products. Please try again.</p>
            )}

            {products && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <Link
                    to={`/products/${product.id}`}
                    key={product.id}
                    className="group cursor-pointer"
                  >
                    <div className="relative overflow-hidden rounded-2xl bg-[#eff4ff] mb-6 border border-[#c7c4d8]/10 aspect-[4/5]">
                      <img
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        src={product.imageUrl}
                      />
                      <div className="absolute inset-0 bg-[#3525cd]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {product.stock === 0 && (
                        <div className="absolute top-4 left-4 z-10 bg-white/40 backdrop-blur-md border border-white/15 px-2 py-1 rounded-full text-[10px] font-bold text-[#ba1a1a]">
                          OUT OF STOCK
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-[16px] font-medium text-[#0b1c30] line-clamp-1">
                          {product.name}
                        </h4>
                        <p className="text-[13px] text-[#464555] capitalize">
                          {product.category}
                        </p>
                      </div>
                      <p className="text-[16px] font-bold text-[#3525cd]">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
