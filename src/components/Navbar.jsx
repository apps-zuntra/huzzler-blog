import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Safe SVG Icons for Menu and Close
function MenuIcon({ size = 24, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function XIcon({ size = 24, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

const NAV_ITEMS = [
  { name: "Home", href: "https://huzzler.io/" },
  { name: "Blog", path: "/" },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (item) => {
    if (item.path) {
      return location.pathname === item.path;
    }
    return false;
  };

  const handleNavigate = (item) => {
    if (item.href) {
      window.open(item.href, "_blank");
    } else if (item.path) {
      navigate(item.path);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-[1000] bg-white border-b border-gray-200">
      <div className="w-full px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => handleNavigate({ path: "/" })}
          className="flex items-center gap-3 cursor-pointer"
        >
          <img
            src="https://res.cloudinary.com/dqsyzpxkg/image/upload/v1783590626/1000497503_dep9re.jpg"
            alt="Logo"
            className="w-9 h-9 rounded-md object-cover"
          />
          <div className="text-lg font-medium text-gray-900">
            Huzzler <span className="text-[#6D4AFF]">AI</span>
          </div>
        </div>

        {/* Center Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) =>
            item.href ? (
              <a
                key={item.name}
                href={item.href}
                className="text-base transition-colors font-medium text-gray-600 hover:text-gray-900 no-underline cursor-pointer"
              >
                {item.name}
              </a>
            ) : (
              <button
                key={item.name}
                onClick={() => handleNavigate(item)}
                className={`text-base transition-colors cursor-pointer bg-transparent border-0 ${
                  isActive(item)
                    ? "font-semibold text-[#6D4AFF]"
                    : "font-medium text-gray-600 hover:text-gray-900"
                }`}
              >
                {item.name}
              </button>
            )
          )}
        </nav>

        {/* Right Actions - Desktop */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="https://huzzler.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-gray-900 font-medium hover:text-[#6D4AFF] transition-colors cursor-pointer no-underline bg-transparent"
          >
            Login
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.huzzler.app"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#6D4AFF] text-white px-6 py-3 rounded-xl font-semibold text-[15px] hover:bg-[#5b3be8] transition-colors cursor-pointer no-underline inline-block"
          >
            Get Started →
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center justify-center p-2 text-gray-600 bg-transparent border-0 cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 border-t border-gray-200 bg-white shadow-xl z-50">
          <div className="flex flex-col px-4 py-4 space-y-4">
            {NAV_ITEMS.map((item) =>
              item.href ? (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-left text-lg font-medium text-gray-600 no-underline cursor-pointer"
                >
                  {item.name}
                </a>
              ) : (
                <button
                  key={item.name}
                  onClick={() => handleNavigate(item)}
                  className={`text-left text-lg bg-transparent border-0 cursor-pointer ${
                    isActive(item)
                      ? "font-semibold text-[#6D4AFF]"
                      : "font-medium text-gray-600"
                  }`}
                >
                  {item.name}
                </button>
              )
            )}
            <div className="pt-4 flex flex-col gap-3 border-t border-gray-100">
              <a
                href="https://huzzler.app/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-left text-lg font-medium text-gray-900 no-underline cursor-pointer"
              >
                Login
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.huzzler.app"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-[#6D4AFF] text-white text-center py-3 rounded-xl font-semibold no-underline cursor-pointer"
              >
                Get Started →
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}