import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { smoothScrollTo } from "@/lib/utils";
import LanguageSelector from "./LanguageSelector";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/hooks/use-auth";
import logo from "@/imgs/log.png";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useTranslation("header");
  const [location, setLocation] = useLocation();
  const { user } = useAuth();
  const onHomePage = location === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    if (!onHomePage) {
      setLocation("/");
      setTimeout(() => smoothScrollTo(id), 350);
    } else {
      setTimeout(() => smoothScrollTo(id), 200);
    }
  };

  const navLinks = [
    { name: "home", id: "home", type: "scroll" as const },
    { name: "about", id: "about", type: "scroll" as const },
    { name: "services", id: "services", type: "scroll" as const },
    { name: "vision", id: "vision", type: "scroll" as const },
    { name: "contact", id: "contact", type: "scroll" as const },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-white/90 backdrop-blur-sm",
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="CSF Solution"
              className="h-12 w-auto transition-transform group-hover:scale-105"
            />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-lg font-extrabold text-gray-900 tracking-tight">
                CSF SOLUTION
              </span>
              <span className="text-[11px] uppercase tracking-widest text-primary font-semibold">
                Food Tech Consulting
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-gray-700 hover:text-primary text-sm font-medium transition-colors duration-200 relative group"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavLinkClick(link.id);
                }}
              >
                {t(link.name)}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <Link
              href="/posts"
              className="text-gray-700 hover:text-primary text-sm font-medium transition-colors duration-200"
            >
              {t("posts", "Bài viết")}
            </Link>
            <LanguageSelector />
            {user?.role === "admin" ? (
              <Link
                href="/admin"
                className="text-sm font-semibold bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              >
                <i className="fas fa-user-shield mr-2" />
                Quản trị
              </Link>
            ) : null}
          </nav>

          <div className="lg:hidden flex items-center gap-3">
            <LanguageSelector />
            <button
              className="text-gray-700 hover:text-primary focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <i
                className={`fas ${
                  isMobileMenuOpen ? "fa-times" : "fa-bars"
                } text-2xl`}
              ></i>
            </button>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "lg:hidden bg-white border-t border-gray-100 transition-all duration-300 overflow-hidden",
          isMobileMenuOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
              onClick={(e) => {
                e.preventDefault();
                handleNavLinkClick(link.id);
              }}
            >
              {t(link.name)}
            </a>
          ))}
          <Link
            href="/posts"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {t("posts", "Bài viết")}
          </Link>
          {user?.role === "admin" && (
            <Link
              href="/admin"
              className="block px-3 py-2 rounded-md text-base font-medium text-primary"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <i className="fas fa-user-shield mr-2" /> Quản trị
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
