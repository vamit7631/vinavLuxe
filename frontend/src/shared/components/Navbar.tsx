import { Link, useLocation } from "react-router-dom";
import { useAppSelector } from "../hooks/redux";

export default function Navbar() {
  const location = useLocation();
  const cartCount = useAppSelector((s) => s.cart.items.reduce((n, i) => n + i.quantity, 0));

  const navLink = (to: string, label: string) => {
    const active = location.pathname === to;
    return (
      <Link
        to={to}
        className={`text-[16px] transition-colors duration-300 ${
          active
            ? "text-[#3525cd] font-bold border-b-2 border-[#3525cd]"
            : "text-[#565e74] hover:text-[#3525cd]"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="w-full top-0 sticky z-50 bg-[#f8f9ff]/80 backdrop-blur-xl border-b border-[#c7c4d8]/20">
      <nav className="flex justify-between items-center px-4 md:px-12 py-4 max-w-[1280px] mx-auto">
        <div className="flex items-center gap-12">
          <Link to="/" className="text-2xl font-extrabold text-[#3525cd] tracking-tighter">
            AuraCommerce
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {navLink("/", "Shop")}
            {navLink("/categories", "Categories")}
            <a className="text-[16px] text-[#565e74] hover:text-[#3525cd] transition-colors cursor-pointer">Wishlist</a>
            {navLink("/assistant", "FAQ")}
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center bg-[#e5eeff] px-4 py-2 rounded-full border border-[#c7c4d8]/20">
            <span className="material-symbols-outlined text-[#777587] text-[20px]">search</span>
            <input
              className="bg-transparent border-none focus:ring-0 text-[16px] ml-2 w-48"
              placeholder="Search curated collections..."
              type="text"
            />
          </div>
          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative text-[#3525cd] cursor-pointer active:opacity-70">
              <span className="material-symbols-outlined">shopping_cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#3525cd] text-white text-[10px] flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/login" className="text-[#3525cd] cursor-pointer active:opacity-70">
              <span className="material-symbols-outlined">person</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
