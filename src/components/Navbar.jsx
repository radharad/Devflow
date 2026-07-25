import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "../constants";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-neutral-950/80 border-b border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <a href="#banner" className="group">
            <h2 className="text-3xl font-extrabold tracking-tight">
              <span className="text-white">Dev</span>
              <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Flow
              </span>
            </h2>
          </a>
          <ul className="hidden lg:flex items-center gap-10">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className="relative text-[15px] font-medium text-neutral-300 transition duration-300 hover:text-white before:absolute before:-bottom-2 before:left-0 before:h-[2px] before:w-0 before:bg-gradient-to-r before:from-violet-500 before:to-pink-500 before:transition-all before:duration-300 hover:before:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#pricing"
              className="px-5 py-2.5 rounded-full border border-white/10 text-white transition-all duration-300 hover:border-violet-500 hover:bg-white/5"
            >
              Pricing
            </a>
            <a
              href="#workflow"
              className="rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-6 py-2.5 font-medium text-white shadow-lg shadow-violet-600/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-violet-500/50"
            >
              Get Started
            </a>
          </div>
          <button
            onClick={toggleNavbar}
            className="lg:hidden p-2 rounded-lg border border-white/10 hover:bg-white/5 transition"
          >
            {mobileDrawerOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          mobileDrawerOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="border-t border-white/10 bg-neutral-950/95 backdrop-blur-xl">
          <ul className="flex flex-col items-center py-8 space-y-6">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  onClick={() => setMobileDrawerOpen(false)}
                  className="text-lg text-neutral-300 hover:text-violet-400 transition"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4 px-6 pb-8">
            <a
              href="#pricing"
              onClick={() => setMobileDrawerOpen(false)}
              className="w-full rounded-full border border-white/10 py-3 text-center hover:bg-white/5 transition"
            >
              Pricing
            </a>
            <a
              href="#workflow"
              onClick={() => setMobileDrawerOpen(false)}
              className="w-full rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 py-3 text-center font-medium text-white transition hover:opacity-90"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;