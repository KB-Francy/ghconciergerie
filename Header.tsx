import { APP_LOGO } from "@/const";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

  const handleSectionClick = (sectionId: string) => {
    // Naviguer vers l'accueil avec l'ancre
    if (window.location.pathname === "/") {
      // Si déjà sur l'accueil, faire défiler
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      // Sinon, naviguer vers l'accueil avec l'ancre
      window.location.href = `/#${sectionId}`;
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={APP_LOGO} alt="Goo-Home Conciergerie" className="h-12 w-12" />
            <div className="flex flex-col">
              <span className="font-bold text-xl text-[#1e3a5f]">Goo-Home</span>
              <span className="text-sm text-[#CDAF63] font-semibold">Conciergerie</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="/"
              className="text-foreground hover:text-[#1e3a5f] transition-colors font-medium"
            >
              Accueil
            </a>
            <button
              onClick={() => handleSectionClick("services")}
              className="text-foreground hover:text-[#1e3a5f] transition-colors font-medium"
            >
              Services
            </button>
            <button
              onClick={() => handleSectionClick("formules")}
              className="text-foreground hover:text-[#1e3a5f] transition-colors font-medium"
            >
              Formules
            </button>
            <button
              onClick={() => handleSectionClick("tarification")}
              className="text-foreground hover:text-[#1e3a5f] transition-colors font-medium"
            >
              Tarifs
            </button>

            <a
              href="/devis"
              className="text-foreground hover:text-[#1e3a5f] transition-colors font-medium"
            >
              Devis
            </a>

            <a
              href="/reports"
              className="text-foreground hover:text-[#1e3a5f] transition-colors font-medium"
            >
              Rapports
            </a>
            <button
              onClick={() => handleSectionClick("temoignages")}
              className="text-foreground hover:text-[#1e3a5f] transition-colors font-medium"
            >
              Témoignages
            </button>
            <Button
              onClick={() => handleSectionClick("contact")}
              className="bg-[#CDAF63] hover:bg-[#b89a50] text-[#1e3a5f]"
            >
              Contact
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a
                href="/"
                className="text-left text-foreground hover:text-[#1e3a5f] transition-colors font-medium py-2 block"
              >
                Accueil
              </a>
              <button
                onClick={() => handleSectionClick("services")}
                className="text-left text-foreground hover:text-[#1e3a5f] transition-colors font-medium py-2"
              >
                Services
              </button>
              <button
                onClick={() => handleSectionClick("formules")}
                className="text-left text-foreground hover:text-[#1e3a5f] transition-colors font-medium py-2"
              >
                Formules
              </button>
              <button
                onClick={() => handleSectionClick("tarification")}
                className="text-left text-foreground hover:text-[#1e3a5f] transition-colors font-medium py-2"
              >
                Tarifs
              </button>

              <a
                href="/devis"
                className="text-left text-foreground hover:text-[#1e3a5f] transition-colors font-medium py-2 block"
              >
                Devis
              </a>

              <a
                href="/reports"
                className="text-left text-foreground hover:text-[#1e3a5f] transition-colors font-medium py-2 block"
              >
                Rapports
              </a>
              <button
                onClick={() => handleSectionClick("temoignages")}
                className="text-left text-foreground hover:text-[#1e3a5f] transition-colors font-medium py-2"
              >
                Témoignages
              </button>
              <Button
                onClick={() => handleSectionClick("contact")}
                className="bg-[#CDAF63] hover:bg-[#b89a50] text-[#1e3a5f] w-full"
              >
                Contact
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
