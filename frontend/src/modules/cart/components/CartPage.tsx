import { Link } from "react-router-dom";
import Navbar from "../../../shared/components/Navbar";
import Footer from "../../../shared/components/Footer";
import { useAppDispatch, useAppSelector } from "../../../shared/hooks/redux";
import { removeFromCart, updateQuantity, clearCart } from "../cartSlice";

const AI_RECOMMENDATIONS = [
  {
    name: "Leather Coaster Set",
    price: 25.0,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlCn23NoRemNRbpjrOlz9UGjtR0peXmsQs8Km6XQ3jcRqx73Sn_i2PrY0tLJ3FpNvZS-BO8sBGG_tIbq2SJsKudy4LaOsyIKbCFlNXdkHqB3kaZ28QljmacQzwgGkTVGrjymzUzlHGmhl3JsScNXmK65CV9qLjdH3nCiIL-k6AFoQ7GhHobEltFZRhZ-QcHH2eb1S4tl3rxpKn-ROnBQpwhHQY21rdj9HphR3Jnkq0MXyFkXHeug_smGIJR8Y_mMogs8rBnpvA3z4",
  },
  {
    name: "Organic Cotton Socks",
    price: 18.0,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOLD7GxNy0jTP6N-CMdLtOXGp5OusuJIqhDsvuFQiIUyMRWZe-3swW1qSYxh2S_dG8tWo5Inhsmxcv_Vcdw4QMiBO9UYiMFiqX7CYafSj_Y7HO2ZYnDKseo2b5FB115JL3WaBy_ao-zjgTYyzDIeQhsWQqxjmCgqSQITEdm0YVyI4BKqRMCzwxzxb9EN9X8xSUskVFhKaYmSP2AytNXaMm9b9GIXXAjzSjWFXiqy3dxwd1DOtdIMIjtTXR1-Cxoj9uZ9eQKmJOsf4",
  },
];

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((s) => s.cart.items);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 0 ? 15 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-[#f8f9ff] text-[#0b1c30] font-sans min-h-screen">
      <Navbar />

      <main className="max-w-[1280px] mx-auto px-4 md:px-12 py-12">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Cart items */}
          <div className="flex-grow lg:w-2/3">
            <div className="mb-8">
              <h1 className="text-[48px] font-semibold text-[#0b1c30] mb-2">Shopping Cart</h1>
              <p className="text-[16px] text-[#565e74]">
                {items.length === 0
                  ? "Your cart is empty."
                  : `You have ${items.length} item${items.length > 1 ? "s" : ""} selected for intelligent delivery.`}
              </p>
            </div>

            {items.length === 0 ? (
              <div className="text-center py-24">
                <span className="material-symbols-outlined text-6xl text-[#c7c4d8]">
                  shopping_cart
                </span>
                <p className="mt-4 text-[#565e74] text-[18px]">Nothing here yet.</p>
                <Link
                  to="/"
                  className="mt-6 inline-block bg-[#3525cd] text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity"
                >
                  Shop Now
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex flex-col sm:flex-row gap-6 p-6 bg-white rounded-xl border border-[#c7c4d8]/10 hover:shadow-sm transition-all relative overflow-hidden"
                  >
                    {/* aura-pulse line */}
                    <div
                      className="absolute left-0 top-0 w-full h-[2px] opacity-60"
                      style={{
                        background: "#4f46e5",
                        animation: "scan 4s ease-in-out infinite",
                      }}
                    />
                    <div className="w-full sm:w-40 h-40 rounded-lg overflow-hidden bg-[#e5eeff] flex items-center justify-center text-[#565e74] text-sm">
                      <span className="material-symbols-outlined text-4xl text-[#c7c4d8]">
                        inventory_2
                      </span>
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-[24px] font-medium text-[#0b1c30]">{item.name}</h3>
                          <span className="text-[24px] font-medium text-[#3525cd]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        <div className="mt-2 flex gap-2">
                          <span className="px-2 py-1 bg-[#d3e4fe]/40 text-[#464555] text-[11px] font-bold rounded-full uppercase tracking-wider">
                            In Stock
                          </span>
                          <div className="flex items-center gap-1 bg-white/70 backdrop-blur-md border border-white/30 px-3 py-1 rounded-full">
                            <span
                              className="material-symbols-outlined text-[14px] text-[#3525cd]"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              auto_awesome
                            </span>
                            <span className="text-[11px] font-bold text-[#3525cd]">98% Match</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-[#c7c4d8] rounded-full p-1 bg-[#eff4ff]">
                          <button
                            onClick={() =>
                              item.quantity > 1
                                ? dispatch(updateQuantity({ productId: item.productId, quantity: item.quantity - 1 }))
                                : dispatch(removeFromCart(item.productId))
                            }
                            className="w-8 h-8 flex items-center justify-center hover:text-[#3525cd] transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">remove</span>
                          </button>
                          <span className="px-4 font-bold text-[#0b1c30]">{item.quantity}</span>
                          <button
                            onClick={() =>
                              dispatch(updateQuantity({ productId: item.productId, quantity: item.quantity + 1 }))
                            }
                            className="w-8 h-8 flex items-center justify-center hover:text-[#3525cd] transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">add</span>
                          </button>
                        </div>
                        <button
                          onClick={() => dispatch(removeFromCart(item.productId))}
                          className="text-[#565e74] hover:text-[#ba1a1a] transition-colors flex items-center gap-2"
                        >
                          <span className="material-symbols-outlined text-[20px]">delete_outline</span>
                          <span className="text-[13px] font-semibold">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Carbon neutral banner */}
                <div
                  className="mt-8 p-8 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.3)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="material-symbols-outlined text-[#3525cd]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      eco
                    </span>
                    <h4 className="text-[24px] font-medium text-[#0b1c30]">Carbon-Neutral Shipping</h4>
                  </div>
                  <p className="text-[16px] text-[#565e74] max-w-2xl">
                    AuraCommerce offsets the carbon footprint of every delivery. Your order will be
                    consolidated into a single eco-friendly package to minimize waste.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar: Order summary + AI optimizer */}
          {items.length > 0 && (
            <aside className="w-full lg:w-1/3">
              <div className="sticky top-24 space-y-6">
                {/* Order Summary */}
                <div className="p-8 bg-[#213145] text-white rounded-2xl shadow-xl">
                  <h2 className="text-[24px] font-medium mb-6">Order Summary</h2>
                  <div className="space-y-4 border-b border-white/20 pb-6">
                    <div className="flex justify-between text-[16px]">
                      <span className="text-[#bec6e0]">Subtotal</span>
                      <span className="font-semibold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[16px]">
                      <span className="text-[#bec6e0]">Shipping</span>
                      <span className="font-semibold">${shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[16px]">
                      <span className="text-[#bec6e0]">Tax (Estimated)</span>
                      <span className="font-semibold">${tax.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="flex justify-between py-6">
                    <span className="text-[24px] font-medium">Total</span>
                    <span className="text-[24px] font-medium">${total.toFixed(2)}</span>
                  </div>
                  <button className="w-full py-4 bg-[#3525cd] text-white font-bold rounded-lg shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-200">
                    Proceed to Checkout
                  </button>
                  <button
                    onClick={() => dispatch(clearCart())}
                    className="w-full mt-3 py-3 border border-white/20 text-white/70 font-medium rounded-lg hover:bg-white/10 transition-colors text-sm"
                  >
                    Clear Cart
                  </button>
                </div>

                {/* AI Optimizer */}
                <div
                  className="p-8 rounded-2xl relative overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(79,70,229,0.2)",
                  }}
                >
                  <div className="absolute -right-12 -top-12 w-32 h-32 bg-[#3525cd]/10 blur-3xl rounded-full" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <span
                        className="material-symbols-outlined text-[#3525cd]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        auto_awesome
                      </span>
                      <h3 className="text-[13px] font-bold text-[#3525cd] uppercase tracking-widest">
                        Aura Optimizer
                      </h3>
                    </div>
                    <h4 className="text-[24px] font-medium text-[#0b1c30] mb-2">
                      You're $12.00 away from Free Shipping
                    </h4>
                    <p className="text-[16px] text-[#565e74] mb-6 text-sm">
                      Add one of these items selected by Aura AI to maximize your value and unlock
                      free delivery.
                    </p>
                    <div className="space-y-4">
                      {AI_RECOMMENDATIONS.map((rec) => (
                        <div
                          key={rec.name}
                          className="flex items-center gap-4 p-3 bg-white/50 rounded-xl border border-[#3525cd]/5 hover:border-[#3525cd]/20 transition-all group cursor-pointer"
                        >
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-[#e5eeff]">
                            <img src={rec.img} alt={rec.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow">
                            <p className="text-sm font-bold text-[#0b1c30] line-clamp-1">{rec.name}</p>
                            <p className="text-xs text-[#3525cd] font-bold">${rec.price.toFixed(2)}</p>
                          </div>
                          <button className="w-8 h-8 rounded-full border border-[#3525cd]/30 flex items-center justify-center text-[#3525cd] group-hover:bg-[#3525cd] group-hover:text-white transition-all">
                            <span className="material-symbols-outlined text-[18px]">add</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>

      <Footer />

      <style>{`
        @keyframes scan {
          0% { top: -10%; }
          50% { top: 110%; }
          100% { top: -10%; }
        }
      `}</style>
    </div>
  );
}
