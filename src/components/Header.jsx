import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "../images/logo.jpeg";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Track Shipment", path: "/track" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link to="/">
          <img
            src={logo}
            alt="BDK Logistics"
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative font-medium transition duration-300 ${
                  isActive
                    ? "text-orange-500"
                    : "text-slate-700 hover:text-orange-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/login"
            className="rounded-full border border-[#0B1F5E] px-5 py-2 font-medium text-[#0B1F5E] transition hover:bg-[#0B1F5E] hover:text-white"
          >
            Login
          </Link>

          <Link
            to="/book"
            className="flex items-center gap-2 rounded-full bg-orange-500 px-6 py-2.5 font-semibold text-white transition hover:bg-orange-600 hover:shadow-xl"
          >
            Book Delivery
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden"
        >
          {isOpen ? (
            <X size={30} className="text-[#0B1F5E]" />
          ) : (
            <Menu size={30} className="text-[#0B1F5E]" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden bg-white transition-all duration-300 lg:hidden ${
          isOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="space-y-6 px-6 py-6">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block text-lg font-medium ${
                  isActive
                    ? "text-orange-500"
                    : "text-slate-700 hover:text-orange-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <hr />

          <Link
            to="/login"
            onClick={() => setIsOpen(false)}
            className="block rounded-full border border-[#0B1F5E] py-3 text-center font-medium text-[#0B1F5E]"
          >
            Login
          </Link>

          <Link
            to="/book"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 rounded-full bg-orange-500 py-3 font-semibold text-white"
          >
            Book Delivery
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;