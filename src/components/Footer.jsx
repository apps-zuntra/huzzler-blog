import React from "react";
import { useNavigate } from "react-router-dom";

// Safe SVG Icons
function LinkedinIcon({ size = 18 }) {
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
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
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
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ size = 18 }) {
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
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" />
    </svg>
  );
}

export default function Footer() {
  const navigate = useNavigate();

  const handleLinkClick = (item) => {
    if (item === "Blog") {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (item === "About Us" || item === "About") {
      window.open("https://huzzler.io/about", "_blank");
    } else if (item === "Help Center" || item === "FAQ") {
      window.open("https://huzzler.io/faq", "_blank");
    } else if (item === "Careers") {
      window.open("https://huzzler.io/", "_blank");
    } else if (item === "Contact") {
      window.open("https://huzzler.io/", "_blank");
    } else {
      window.open("https://huzzler.io/", "_blank");
    }
  };

  return (
    <footer className="relative text-white pt-0 bg-transparent flex flex-col mt-12">
      {/* Inline Keyframes Style for Hardware-Accelerated Wave Animation */}
      <style>{`
        @keyframes hzFooterWave {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
      `}</style>

      {/* Top Animated Wave Divider */}
      <div className="w-full overflow-hidden leading-none bg-transparent relative h-20 md:h-32 -mt-20 md:-mt-32 z-10 shrink-0 pointer-events-none">
        <div
          className="relative w-[200%] h-full flex pointer-events-none z-10"
          style={{ animation: "hzFooterWave 8s linear infinite", willChange: "transform" }}
        >
          <svg className="w-1/2 h-full text-[#080811] fill-current" viewBox="0 0 2880 200" preserveAspectRatio="none">
            <path d="M 0 100 Q 360 160 720 100 T 1440 100 Q 1800 160 2160 100 T 2880 100 L 2880 200 L 0 200 Z" />
          </svg>
          <svg className="w-1/2 h-full text-[#080811] fill-current" viewBox="0 0 2880 200" preserveAspectRatio="none">
            <path d="M 0 100 Q 360 160 720 100 T 1440 100 Q 1800 160 2160 100 T 2880 100 L 2880 200 L 0 200 Z" />
          </svg>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="bg-[#080811] w-full z-20 relative">
        <div className="max-w-[1380px] mx-auto px-8 pt-10 pb-2">
          {/* Main Columns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12">
            {/* Brand & Action Buttons */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4 cursor-pointer" onClick={() => handleLinkClick("Blog")}>
                <img
                  src="https://res.cloudinary.com/dqsyzpxkg/image/upload/v1783590626/1000497503_dep9re.jpg"
                  alt="Logo"
                  className="w-10 h-10 rounded-xl object-cover shadow-lg shadow-[#6C5CE7]/30"
                />
                <span className="text-2xl font-normal text-white tracking-tight">Huzzler</span>
              </div>
              <p className="text-[#94A3B8] text-sm leading-relaxed max-w-sm mb-6">
                Connecting talented freelancers with businesses that need quality work.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
                <button
                  onClick={() => window.open("https://play.google.com/store/apps/details?id=com.huzzler.app", "_blank")}
                  className="bg-[#FFCC00] hover:bg-[#E6B800] text-black font-medium text-sm px-5 py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-md w-full sm:w-auto cursor-pointer border-0"
                >
                  Get Started <span className="text-sm font-mono font-medium">↗</span>
                </button>
                <button
                  onClick={() => window.open("https://huzzler.app/freelance-dashboard/browse-projects", "_blank")}
                  className="border border-[#1E2235] bg-[#121422] hover:bg-[#1A1D30] text-white font-semibold text-sm px-5 py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all w-full sm:w-auto cursor-pointer"
                >
                  Browse Talent <span className="text-sm font-mono font-medium">↗</span>
                </button>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-2.5 flex-wrap">
                {[
                  { label: "in", icon: <LinkedinIcon size={18} />, link: "https://www.linkedin.com/company/huzzler-io/" },
                  { label: "X", icon: <span className="text-base font-bold">𝕏</span>, link: "https://x.com/Huzzler_app" },
                  { label: "Instagram", icon: <InstagramIcon size={18} />, link: "https://www.instagram.com/huzzler_official?igsh=MW93aDYzbXE3dDZ4Zg%3D%3D&utm_source=qr" },
                  { label: "YouTube", icon: <YoutubeIcon size={18} />, link: "https://www.youtube.com/@Huzzler_Official" }
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-[#121422] border border-[#1E2235] text-[#94A3B8] hover:text-white hover:border-[#6C5CE7] transition-all flex items-center justify-center text-sm font-semibold cursor-pointer shrink-0 no-underline"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <div className="flex items-center gap-2 text-white font-medium text-base mb-5">
                Categories
              </div>
              <ul className="space-y-3.5 text-sm text-[#94A3B8] list-none p-0">
                {[
                  "Graphics & Design",
                  "Programming & Tech",
                  "Digital Marketing",
                  "Video & Animation",
                  "Writing & Translation",
                  "AI Services",
                  "Music & Audio",
                  "Data & Analytics",
                  "Business",
                  "Photography",
                  "Personal Growth",
                  "Finance"
                ].map((cat) => (
                  <li
                    key={cat}
                    onClick={() => window.open("https://huzzler.app/freelance-dashboard/browse-projects", "_blank")}
                    className="hover:text-white cursor-pointer transition-colors max-w-[160px]"
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Platform */}
            <div>
              <div className="flex items-center gap-2 text-white font-medium text-base mb-5">
                Platform
              </div>
              <ul className="space-y-3.5 text-sm text-[#94A3B8] list-none p-0">
                {["Find Talent", "Find Work", "Categories"].map((item) => (
                  <li
                    key={item}
                    onClick={() => window.open("https://huzzler.app/freelance-dashboard/browse-projects", "_blank")}
                    className="flex items-center justify-between hover:text-white cursor-pointer transition-colors group max-w-[140px]"
                  >
                    <span>{item}</span>
                    <span className="text-xs text-[#475569] group-hover:text-white transition-colors">›</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <div className="flex items-center gap-2 text-white font-medium text-base mb-5">
                Resources
              </div>
              <ul className="space-y-3.5 text-sm text-[#94A3B8] list-none p-0">
                {["Help Center", "Blog"].map((item) => (
                  <li
                    key={item}
                    onClick={() => handleLinkClick(item)}
                    className="flex items-center justify-between hover:text-white cursor-pointer transition-colors group max-w-[140px]"
                  >
                    <span>{item}</span>
                    <span className="text-xs text-[#475569] group-hover:text-white transition-colors">›</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <div className="flex items-center gap-2 text-white font-medium text-base mb-5">
                Company
              </div>
              <ul className="space-y-3.5 text-sm text-[#94A3B8] list-none p-0">
                {["About Us", "Careers", "Contact"].map((item) => (
                  <li
                    key={item}
                    onClick={() => handleLinkClick(item)}
                    className="flex items-center justify-between hover:text-white cursor-pointer transition-colors group max-w-[140px]"
                  >
                    <span>{item}</span>
                    <span className="text-xs text-[#475569] group-hover:text-white transition-colors">›</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="border-t border-[#1E2235] pt-6 pb-6 flex flex-col sm:flex-row justify-between items-center text-sm text-[#94A3B8] gap-4">
            <span>© 2026 Huzzler. All rights reserved.</span>
            <div className="flex items-center gap-6">
              <a
                href="https://deva689.github.io/huzzler-privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white cursor-pointer transition-colors text-[#94A3B8] no-underline"
              >
                Privacy Policy
              </a>
              <span className="text-[#334155]">|</span>
              <a
                href="https://deva689.github.io/huzzler-privacy-policy/terms.html"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white cursor-pointer transition-colors text-[#94A3B8] no-underline"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}