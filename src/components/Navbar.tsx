"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";

const megaMenuData = {
  Services: {
    items: [
      { name: "AEO SEO", href: "/services/aeo-seo", desc: "Answer Engine Optimization" },
      { name: "Generative Engine Optimization", href: "/services/generative-engine-optimization", desc: "Be featured in AI answers" },
      { name: "AI SEO Services", href: "/services/ai-seo-services", desc: "AI-powered SEO strategies" },
      { name: "LLM SEO Services", href: "/services/llm-seo-services", desc: "Optimize for ChatGPT & LLMs" },
      { name: "White Label SEO", href: "/services/white-label-seo", desc: "Scale your agency" },
      { name: "SEO Outsourcing", href: "/services/seo-outsourcing", desc: "Expert SEO team on demand" },
    ],
  },
  Industries: {
    items: [
      { name: "Healthcare", href: "/industries/healthcare" },
      { name: "Hotels", href: "/industries/hotels" },
      { name: "SaaS", href: "/industries/saas" },
      { name: "Lawyers", href: "/industries/lawyers" },
      { name: "Real Estate", href: "/industries/real-estate" },
      { name: "Dentists", href: "/industries/dentists" },
      { name: "Ecommerce", href: "/industries/ecommerce" },
    ],
  },
  Sectors: {
    items: [
      { name: "B2B SEO", href: "/sectors/b2b" },
      { name: "B2C SEO", href: "/sectors/b2c" },
      { name: "D2C SEO", href: "/sectors/d2c" },
    ],
  },
  "Tech Stack": {
    items: [
      { name: "Shopify SEO", href: "/tech-stack/shopify" },
      { name: "WordPress SEO", href: "/tech-stack/wordpress" },
      { name: "Webflow SEO", href: "/tech-stack/webflow" },
      { name: "React SEO", href: "/tech-stack/react" },
    ],
  },
  Locations: {
    groups: [
      {
        label: "🇮🇳 India",
        items: [
          { name: "Mumbai", href: "/locations/mumbai" },
          { name: "Delhi", href: "/locations/delhi" },
          { name: "Bangalore", href: "/locations/bangalore" },
          { name: "Chennai", href: "/locations/chennai" },
          { name: "Hyderabad", href: "/locations/hyderabad" },
          { name: "Pune", href: "/locations/pune" },
          { name: "Kolkata", href: "/locations/kolkata" },
          { name: "Ahmedabad", href: "/locations/ahmedabad" },
        ],
      },
      {
        label: "🇦🇪 UAE",
        items: [
          { name: "Dubai", href: "/locations/dubai" },
          { name: "Abu Dhabi", href: "/locations/abu-dhabi" },
        ],
      },
      {
        label: "🇬🇧 UK",
        items: [
          { name: "London", href: "/locations/london" },
          { name: "Manchester", href: "/locations/manchester" },
          { name: "Birmingham", href: "/locations/birmingham" },
          { name: "Leeds", href: "/locations/leeds" },
        ],
      },
      {
        label: "🇺🇸 USA",
        items: [
          { name: "New York", href: "/locations/new-york" },
          { name: "Los Angeles", href: "/locations/los-angeles" },
          { name: "San Francisco", href: "/locations/san-francisco" },
          { name: "Chicago", href: "/locations/chicago" },
        ],
      },
      {
        label: "🌏 More",
        items: [
          { name: "Toronto", href: "/locations/toronto" },
          { name: "Sydney", href: "/locations/sydney" },
          { name: "Singapore", href: "/locations/singapore" },
          { name: "Hong Kong", href: "/locations/hong-kong" },
        ],
      },
    ],
  },
};

type MenuKey = keyof typeof megaMenuData;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuEnter = (key: MenuKey) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveMenu(key);
  };

  const handleMenuLeave = () => {
    closeTimerRef.current = setTimeout(() => setActiveMenu(null), 200);
  };

  const navLinks: { name: string; href?: string; menuKey?: MenuKey }[] = [
    { name: "Services", menuKey: "Services" },
    { name: "Industries", menuKey: "Industries" },
    { name: "Sectors", menuKey: "Sectors" },
    { name: "Tech Stack", menuKey: "Tech Stack" },
    { name: "Locations", menuKey: "Locations" },
    { name: "Pricing", href: "/#pricing" },
  ];

  const renderDropdown = (key: MenuKey) => {
    const menu = megaMenuData[key];
    if ("groups" in menu) {
      return (
        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50" onMouseEnter={() => handleMenuEnter(key)} onMouseLeave={handleMenuLeave}>
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 min-w-[640px] animate-fade-in" style={{ animationDuration: "0.2s" }}>
            <div className="grid grid-cols-5 gap-6">
              {menu.groups.map((group) => (
                <div key={group.label}>
                  <p className="text-xs font-bold text-[#94A3B8] uppercase tracking-wider mb-3">{group.label}</p>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="text-sm text-gray-600 hover:text-[#0F52BA] transition-colors font-medium" onClick={() => setActiveMenu(null)}>
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    const items = menu.items as { name: string; href: string; desc?: string }[];
    const hasDesc = items.some((i) => i.desc);
    return (
      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50" onMouseEnter={() => handleMenuEnter(key)} onMouseLeave={handleMenuLeave}>
        <div className={`bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 animate-fade-in ${hasDesc ? "min-w-[340px]" : "min-w-[200px]"}`} style={{ animationDuration: "0.2s" }}>
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-[#E8F0FE] transition-colors group" onClick={() => setActiveMenu(null)}>
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A] group-hover:text-[#0F52BA] transition-colors">{item.name}</p>
                    {item.desc && <p className="text-xs text-[#94A3B8] mt-0.5">{item.desc}</p>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-3" : "bg-white/90 backdrop-blur-sm py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0F52BA] to-[#FF6B35] rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white" stroke="white" strokeWidth="1.5" />
              </svg>
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-tight">
                <span className="text-[#0F52BA]">SEO</span>
                <span className="text-[#FF6B35]"> Masala</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.menuKey && handleMenuEnter(link.menuKey)}
                onMouseLeave={handleMenuLeave}
              >
                {link.href ? (
                  <Link href={link.href} className="font-medium text-[15px] px-4 py-2 rounded-lg transition-colors duration-200 hover:text-[#0F52BA] hover:bg-[#E8F0FE]/50 text-gray-700">
                    {link.name}
                  </Link>
                ) : (
                  <button className={`font-medium text-[15px] px-4 py-2 rounded-lg transition-colors duration-200 hover:text-[#0F52BA] hover:bg-[#E8F0FE]/50 flex items-center gap-1 ${activeMenu === link.menuKey ? "text-[#0F52BA] bg-[#E8F0FE]/50" : "text-gray-700"}`}>
                    {link.name}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition-transform duration-200 ${activeMenu === link.menuKey ? "rotate-180" : ""}`}>
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                )}
                {link.menuKey && activeMenu === link.menuKey && renderDropdown(link.menuKey)}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="#contact" className="px-5 py-2.5 rounded-full font-semibold text-sm border-2 border-[#0F52BA] text-[#0F52BA] hover:bg-[#0F52BA] hover:text-white transition-all duration-200">
              Contact Us
            </Link>
            <Link href="/#pricing" className="px-5 py-2.5 rounded-full font-semibold text-sm bg-gradient-to-r from-[#0F52BA] to-[#2563EB] text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200 transform hover:scale-105">
              Get Free Audit
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors" aria-label="Toggle menu">
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`w-full h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`w-full h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? "max-h-[80vh] mt-4" : "max-h-0"}`}>
          <div className="bg-white rounded-2xl shadow-xl p-6 space-y-3 max-h-[70vh] overflow-y-auto">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.href ? (
                  <Link href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 font-medium hover:text-[#0F52BA] transition-colors py-2">
                    {link.name}
                  </Link>
                ) : (
                  <details className="group">
                    <summary className="flex items-center justify-between text-gray-700 font-medium hover:text-[#0F52BA] transition-colors py-2 cursor-pointer list-none">
                      {link.name}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-open:rotate-180"><path d="M6 9l6 6 6-6" /></svg>
                    </summary>
                    <div className="pl-4 mt-1 space-y-1 border-l-2 border-[#E8F0FE] ml-2">
                      {link.menuKey && "items" in megaMenuData[link.menuKey] &&
                        (megaMenuData[link.menuKey] as { items: { name: string; href: string }[] }).items.map((item) => (
                          <Link key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="block text-sm text-gray-600 hover:text-[#0F52BA] py-1.5 transition-colors">
                            {item.name}
                          </Link>
                        ))
                      }
                      {link.menuKey && "groups" in megaMenuData[link.menuKey] &&
                        (megaMenuData[link.menuKey] as { groups: { label: string; items: { name: string; href: string }[] }[] }).groups.map((g) => (
                          <div key={g.label} className="mt-2">
                            <p className="text-xs font-bold text-[#94A3B8] uppercase">{g.label}</p>
                            {g.items.map((item) => (
                              <Link key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="block text-sm text-gray-600 hover:text-[#0F52BA] py-1 transition-colors">
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        ))
                      }
                    </div>
                  </details>
                )}
              </div>
            ))}
            <hr className="border-gray-200" />
            <div className="flex flex-col gap-3 mt-2">
              <Link href="#contact" className="text-center px-5 py-2.5 rounded-full font-semibold text-sm border-2 border-[#0F52BA] text-[#0F52BA] hover:bg-[#0F52BA] hover:text-white transition-all">Contact Us</Link>
              <Link href="/#pricing" className="text-center px-5 py-2.5 rounded-full font-semibold text-sm bg-gradient-to-r from-[#0F52BA] to-[#2563EB] text-white">Get Free Audit</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
