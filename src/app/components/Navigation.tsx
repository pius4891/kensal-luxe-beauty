import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  const links = [
    { path: "/", label: "Home" },
    { path: "/services", label: "Services" },
    { path: "/gallery", label: "Gallery" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            {/* Logo Circle with Image */}
            <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-[#fde6e3] to-[#c7a55b] flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300">
              {!imageError ? (
                <img
                  src="/images/logo.jpg"
                  alt="Kensal Luxe Beauty Logo"
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                // Fallback icon if image doesn't load
                <span className="text-white text-xl font-bold">KL</span>
              )}
            </div>
            <span className="text-2xl tracking-tight font-semibold">
              Kensal Luxe Beauty
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors ${
                  location.pathname === link.path
                    ? "text-[#c7a55b]"
                    : "text-gray-700 hover:text-[#c7a55b]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="px-6 py-2.5 bg-[#c7a55b] text-white rounded-full hover:bg-[#b8944a] transition-colors shadow-md hover:shadow-lg"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-2 transition-colors ${
                    location.pathname === link.path
                      ? "text-[#c7a55b]"
                      : "text-gray-700"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="px-6 py-2.5 bg-[#c7a55b] text-white rounded-full text-center hover:bg-[#b8944a] transition-colors"
              >
                Book Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}