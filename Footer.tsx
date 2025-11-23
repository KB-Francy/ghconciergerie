import { APP_LOGO } from "@/const";
import { Phone, Mail, MapPin, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1e3a5f] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={APP_LOGO} alt="Goo-Home Conciergerie" className="h-12 w-12 bg-white rounded-lg p-1" />
              <div className="flex flex-col">
                <span className="font-bold text-lg">Goo-Home</span>
                <span className="text-sm text-[#CDAF63]">Conciergerie</span>
              </div>
            </div>
            <p className="text-white/80 text-sm">
              Simplifiez vos locations, on s'occupe de tout. Conciergerie professionnelle en Seine-et-Marne.
            </p>
            <p className="text-white/60 text-xs">
              SASU Goofleet - SIREN: 990 234 833<br />
              RCS Melun - Capital: 2 700 €
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Nos Services</h3>
            <ul className="space-y-2 text-white/80 text-sm">
              <li>Gestion de locations meublées</li>
              <li>Sous-location autorisée</li>
              <li>Ménage et blanchisserie</li>
              <li>Maintenance et intendance</li>
              <li>Transferts Goo-VTC</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-white/80 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+33 7 56 87 62 79</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>ghconciergerie01@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>2 rue du Pré des Aulnes<br />77340 Pontault-Combault</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-4 w-4 flex-shrink-0" />
                <a href="https://ghconciergerie.fr" target="_blank" rel="noopener noreferrer" className="hover:text-[#CDAF63] transition-colors">
                  ghconciergerie.fr
                </a>
              </li>
            </ul>
          </div>

          {/* Zone d'intervention */}
          <div>
            <h3 className="font-bold text-lg mb-4">Zone d'intervention</h3>
            <ul className="space-y-1 text-white/80 text-sm">
              <li>Pontault-Combault</li>
              <li>Marne-la-Vallée</li>
              <li>Val d'Europe</li>
              <li>Torcy</li>
              <li>Roissy-en-Brie</li>
              <li>Champs-sur-Marne</li>
              <li>Émerainville</li>
              <li className="text-white/60 italic pt-2">Et toute la Seine-et-Marne</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Goo-Home Conciergerie - SASU Goofleet. Tous droits réservés.</p>
          <div className="flex gap-4">
            <span>Service disponible 7j/7</span>
            <span className="text-[#CDAF63]">•</span>
            <span>TVA: FR68 990 234 833</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
