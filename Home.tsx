import { useAuth } from "@/_core/hooks/useAuth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Home as HomeIcon,
  Calendar,
  Sparkles,
  Shield,
  Clock,
  TrendingUp,
  Star,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Car,
  Users,
  ClipboardCheck,
  DollarSign,
  Zap,
  Gift
} from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  useEffect(() => {
    // Ajouter le schema JSON pour les donnees structurees
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Goo-Home Conciergerie",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "2 rue du Pre des Aulnes",
        "addressLocality": "Pontault-Combault",
        "postalCode": "77340",
        "addressCountry": "FR"
      },
      "telephone": "+33756876279",
      "email": "ghconciergerie01@gmail.com"
    });
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/trpc/contact.submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          json: formData,
        }),
      });

      if (response.ok) {
        toast.success("Merci pour votre message ! Nous vous contacterons très prochainement.");
        setFormData({ name: "", email: "", phone: "", message: "" });
        setIsSubmitting(false);
        return;
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi du message:", error);
    }
    
    // Solution de secours : redirection mailto
    const mailtoLink = `mailto:ghconciergerie01@gmail.com?subject=${encodeURIComponent(
      `Demande de devis - ${formData.name}`
    )}&body=${encodeURIComponent(
      `Nom: ${formData.name}\nEmail: ${formData.email}\nTéléphone: ${formData.phone}\n\nMessage:\n${formData.message || "Demande de devis"}`
    )}`;
    
    window.location.href = mailtoLink;
    toast.info("Ouverture de votre application de messagerie");
    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section 
        id="accueil" 
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/hero-bg.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a5f]/95 to-[#1e3a5f]/70"></div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white py-32">
          <div className="inline-block px-6 py-2 bg-[#CDAF63]/20 border border-[#CDAF63] rounded-full mb-6">
            <span className="text-[#CDAF63] font-semibold">🏠 Goo-Home Conciergerie</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Simplifiez vos locations,<br />
            <span className="text-[#CDAF63]">on s'occupe de tout.</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
            Conciergerie professionnelle à Pontault-Combault spécialisée dans la gestion complète de locations meublées et sous-locations autorisées
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-[#CDAF63] hover:bg-[#b89a50] text-[#1e3a5f] font-semibold text-lg px-8"
              onClick={scrollToContact}
            >
              Demander un devis gratuit
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 border-white text-white hover:bg-white/20 text-lg px-8"
              onClick={() => {
                const element = document.getElementById("services");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Découvrir nos formules
            </Button>
          </div>
        </div>
      </section>

      {/* À propos */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-[#1e3a5f]">
              Goo-Home Conciergerie, votre partenaire de confiance
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Basée à Pontault-Combault en Seine-et-Marne, Goo-Home Conciergerie (SASU Goofleet) est une conciergerie privée et professionnelle qui accompagne les propriétaires dans la gestion complète de leurs locations meublées. Nous garantissons confort, propreté et rentabilité avec une approche réactive, humaine et transparente.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Notre mission est d'offrir aux propriétaires la tranquillité d'esprit d'une gestion clé-en-main, tout en maximisant la rentabilité et la valeur de leur bien immobilier.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-t-4 border-t-[#CDAF63]">
                <CardContent className="p-6 text-center">
                  <Shield className="h-12 w-12 text-[#CDAF63] mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">Transparence</h3>
                  <p className="text-sm text-muted-foreground">Communication claire et suivi détaillé</p>
                </CardContent>
              </Card>
              <Card className="border-t-4 border-t-[#CDAF63]">
                <CardContent className="p-6 text-center">
                  <Clock className="h-12 w-12 text-[#CDAF63] mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">Réactivité</h3>
                  <p className="text-sm text-muted-foreground">Service disponible 7 jours sur 7</p>
                </CardContent>
              </Card>
              <Card className="border-t-4 border-t-[#CDAF63]">
                <CardContent className="p-6 text-center">
                  <Sparkles className="h-12 w-12 text-[#CDAF63] mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">Excellence</h3>
                  <p className="text-sm text-muted-foreground">Satisfaction client au cœur du service</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-[#1e3a5f]">Nos Services Complets</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une gestion de A à Z pour maximiser vos revenus locatifs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-[#1e3a5f]/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <HomeIcon className="h-8 w-8 text-[#1e3a5f]" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#1e3a5f]">Gestion complète de location</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Création et optimisation d'annonces (Airbnb, Booking, Abritel)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Gestion calendrier et tarification dynamique</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Communication voyageurs 7j/7</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Check-in et check-out professionnels</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-[#1e3a5f]/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Sparkles className="h-8 w-8 text-[#1e3a5f]" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#1e3a5f]">Entretien & Maintenance</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Ménage professionnel après chaque séjour</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Blanchisserie et linge de qualité</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Maintenance légère et réparations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Contrôle qualité avec suivi photo</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-[#1e3a5f]/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <ClipboardCheck className="h-8 w-8 text-[#1e3a5f]" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#1e3a5f]">Conciergerie propriétaires</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Gestion administrative complète</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Déclaration et paiement taxes de séjour</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Reporting mensuel détaillé</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Transparence financière totale</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-[#1e3a5f]/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-[#1e3a5f]" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#1e3a5f]">Sous-location professionnelle</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Bail autorisé et conforme</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Gestion complète du bien</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Garantie de paiement des loyers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Valorisation de votre logement</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-[#1e3a5f]/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Car className="h-8 w-8 text-[#1e3a5f]" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#1e3a5f]">Intendance & Services sur mesure</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Suivi de travaux et rénovations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Gestion des clés et accès</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Préparation du logement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span>Entretien extérieur et jardinage</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Formules */}
      <section id="formules" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-[#1e3a5f]">Nos Formules de Gestion</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choisissez la formule adaptée à vos besoins et à votre bien
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="hover:shadow-xl transition-shadow border-2 border-border">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2 text-[#1e3a5f]">STANDARD</h3>
                  <div className="text-4xl font-bold text-[#CDAF63] mb-2">20%</div>
                  <p className="text-sm text-muted-foreground">de commission</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Gestion des réservations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Check-in et check-out</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Ménage professionnel</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Blanchisserie</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Assistance 7j/7</span>
                  </li>
                </ul>
                <div className="space-y-2 text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                  <p className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-[#CDAF63]" /> Service complet</p>
                  <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#CDAF63]" /> Gain de temps</p>
                  <p className="flex items-center gap-2"><Star className="h-4 w-4 text-[#CDAF63]" /> Rentabilité optimisée</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2 border-[#CDAF63] relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#CDAF63] text-[#1e3a5f] px-4 py-1 rounded-full text-sm font-semibold">
                Recommandé
              </div>
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2 text-[#1e3a5f]">PREMIUM</h3>
                  <div className="text-4xl font-bold text-[#CDAF63] mb-2">22%</div>
                  <p className="text-sm text-muted-foreground">de commission</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-semibold">Tout Standard +</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Transferts Goo-VTC inclus</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Suivi qualité renforcé</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Reporting détaillé</span>
                  </li>
                </ul>
                <div className="space-y-2 text-sm text-muted-foreground bg-[#CDAF63]/10 p-4 rounded-lg border border-[#CDAF63]">
                  <p className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-[#CDAF63]" /> Image haut de gamme</p>
                  <p className="flex items-center gap-2"><Users className="h-4 w-4 text-[#CDAF63]" /> Fidélisation voyageurs</p>
                  <p className="flex items-center gap-2"><Shield className="h-4 w-4 text-[#CDAF63]" /> Gestion renforcée</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2 border-border">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2 text-[#1e3a5f]">LUXE</h3>
                  <div className="text-4xl font-bold text-[#CDAF63] mb-2">24%</div>
                  <p className="text-sm text-muted-foreground">de commission</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-semibold">Tout Premium +</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Intendance complète</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Préparation logement VIP</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Reporting personnalisé</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Service conciergerie premium</span>
                  </li>
                </ul>
                <div className="space-y-2 text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                  <p className="flex items-center gap-2"><Star className="h-4 w-4 text-[#CDAF63]" /> Sérénité absolue</p>
                  <p className="flex items-center gap-2"><ClipboardCheck className="h-4 w-4 text-[#CDAF63]" /> Suivi sur mesure</p>
                  <p className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-[#CDAF63]" /> Excellence totale</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Grille Tarifaire Détaillée */}
      <section id="tarification" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-[#1e3a5f]">Grille Tarifaire Détaillée</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transparence totale : découvrez vos revenus nets estimés selon votre formule
            </p>
          </div>

          {/* Tableau des revenus */}
          <div className="max-w-4xl mx-auto mb-16">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#1e3a5f] text-white">
                        <th className="px-6 py-4 text-left font-semibold">Formule</th>
                        <th className="px-6 py-4 text-left font-semibold">Commission</th>
                        <th className="px-6 py-4 text-left font-semibold">Services inclus</th>
                        <th className="px-6 py-4 text-right font-semibold">Revenu net/mois*</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="px-6 py-4 font-semibold text-[#1e3a5f]">STANDARD</td>
                        <td className="px-6 py-4 text-[#CDAF63] font-bold">20%</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">Gestion complète, accueil, ménage, assistance</td>
                        <td className="px-6 py-4 text-right font-bold text-[#1e3a5f]">1 520 €</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50 bg-[#CDAF63]/5">
                        <td className="px-6 py-4 font-semibold text-[#1e3a5f]">PREMIUM</td>
                        <td className="px-6 py-4 text-[#CDAF63] font-bold">22%</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">Standard + bilingue, Goo-VTC, suivi qualité</td>
                        <td className="px-6 py-4 text-right font-bold text-[#1e3a5f]">1 482 €</td>
                      </tr>
                      <tr className="hover:bg-muted/50">
                        <td className="px-6 py-4 font-semibold text-[#1e3a5f]">LUXE</td>
                        <td className="px-6 py-4 text-[#CDAF63] font-bold">24%</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">Premium + intendance, préparation VIP</td>
                        <td className="px-6 py-4 text-right font-bold text-[#1e3a5f]">1 444 €</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
            <p className="text-xs text-muted-foreground mt-4 text-center italic">
              *Exemple : logement loué 25 nuits/mois à 95 €/nuit = 2 375 € brut/mois. Les commissions incluent la TVA (10%).
            </p>
          </div>

          {/* Options supplémentaires */}
          <div className="max-w-5xl mx-auto mb-16">
            <h3 className="text-2xl font-bold mb-8 text-[#1e3a5f] text-center">Options Supplémentaires</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#CDAF63]/10 p-3 rounded-lg">
                      <Zap className="h-6 w-6 text-[#CDAF63]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg mb-2 text-[#1e3a5f]">Blanchisserie Premium</h4>
                      <p className="text-sm text-muted-foreground mb-3">Linge fourni, lavé et repassé par service hôtelier</p>
                      <p className="text-lg font-bold text-[#CDAF63]">À partir de 35 € / séjour</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#CDAF63]/10 p-3 rounded-lg">
                      <Sparkles className="h-6 w-6 text-[#CDAF63]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg mb-2 text-[#1e3a5f]">Maintenance Technique</h4>
                      <p className="text-sm text-muted-foreground mb-3">Petites réparations (ampoules, poignées, plomberie légère)</p>
                      <p className="text-lg font-bold text-[#CDAF63]">25 à 50 € / intervention</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#CDAF63]/10 p-3 rounded-lg">
                      <Car className="h-6 w-6 text-[#CDAF63]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg mb-2 text-[#1e3a5f]">Transfert Goo-VTC</h4>
                      <p className="text-sm text-muted-foreground mb-3">Accueil et transport aéroport/gare des voyageurs</p>
                      <p className="text-lg font-bold text-[#CDAF63]">À partir de 45 € / trajet</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#CDAF63]/10 p-3 rounded-lg">
                      <Gift className="h-6 w-6 text-[#CDAF63]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg mb-2 text-[#1e3a5f]">Photographie HD</h4>
                      <p className="text-sm text-muted-foreground mb-3">Shooting photo professionnel pour annonces</p>
                      <p className="text-lg font-bold text-[#CDAF63]">À partir de 120 €</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Conditions et projections */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="bg-[#1e3a5f]/5 border-[#CDAF63]">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-6 text-[#1e3a5f] flex items-center gap-2">
                  <DollarSign className="h-6 w-6 text-[#CDAF63]" />
                  Conditions de Facturation
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Les commissions incluent la gestion complète et la TVA (10%)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Paiement automatique à chaque réservation encaissée</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Aucun frais fixe, rémunération au résultat</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#CDAF63] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Reporting mensuel transparent et détaillé</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-[#CDAF63]/5 border-[#CDAF63]">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-6 text-[#1e3a5f] flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-[#CDAF63]" />
                  Projection Annuelle
                </h3>
                <p className="text-sm text-muted-foreground mb-6">Exemple : revenu annuel 22 800 € (25 nuits/mois à 95 €)</p>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-sm font-semibold text-[#1e3a5f] mb-1">Formule STANDARD</p>
                    <p className="text-2xl font-bold text-[#CDAF63]">18 240 € net/an</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-sm font-semibold text-[#1e3a5f] mb-1">Formule PREMIUM</p>
                    <p className="text-2xl font-bold text-[#CDAF63]">17 784 € net/an</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-sm font-semibold text-[#1e3a5f] mb-1">Formule LUXE</p>
                    <p className="text-2xl font-bold text-[#CDAF63]">17 328 € net/an</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section id="avantages" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-[#1e3a5f]">Pourquoi Choisir Goo-Home ?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Les avantages d'une conciergerie professionnelle et locale
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-[#1e3a5f]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-[#1e3a5f]" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#1e3a5f]">Optimisation des revenus</h3>
                <p className="text-muted-foreground">
                  Tarification dynamique et taux d'occupation maximisé pour une rentabilité accrue
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-[#1e3a5f]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-[#1e3a5f]" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#1e3a5f]">Gestion professionnelle</h3>
                <p className="text-muted-foreground">
                  Respect des normes Airbnb et Booking, conformité légale et fiscale assurée
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-[#1e3a5f]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-[#1e3a5f]" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#1e3a5f]">Disponibilité 7j/7</h3>
                <p className="text-muted-foreground">
                  Équipe réactive disponible tous les jours pour gérer vos locations
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-[#1e3a5f]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-[#1e3a5f]" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#1e3a5f]">Proximité locale</h3>
                <p className="text-muted-foreground">
                  Présence en Seine-et-Marne pour une intervention rapide et efficace
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section id="temoignages" className="py-20 bg-gradient-to-b from-background to-[#1e3a5f]/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-[#1e3a5f]">Ils Nous Font Confiance</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Découvrez les témoignages de nos clients satisfaits et les résultats qu'ils ont obtenus
            </p>
            
            {/* Statistiques */}
            <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto mb-12">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <p className="text-3xl font-bold text-[#CDAF63] mb-2">98%</p>
                <p className="text-sm text-muted-foreground">Taux de satisfaction client</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <p className="text-3xl font-bold text-[#CDAF63] mb-2">150+</p>
                <p className="text-sm text-muted-foreground">Propriétaires satisfaits</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <p className="text-3xl font-bold text-[#CDAF63] mb-2">4.9/5</p>
                <p className="text-sm text-muted-foreground">Note moyenne clients</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#CDAF63] text-[#CDAF63]" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "Goo-Home a transformé la gestion de mon appartement. Taux d'occupation à 95% et aucun souci ! Je recommande vivement leur professionnalisme."
                </p>
                <p className="text-sm text-muted-foreground mb-6 bg-[#CDAF63]/10 p-3 rounded">
                  <span className="font-semibold">Résultat :</span> +30% de revenus en 6 mois | Formule Premium
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                    JM
                  </div>
                  <div>
                    <p className="font-semibold">Jean Martin</p>
                    <p className="text-sm text-muted-foreground">Propriétaire à Pontault-Combault</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#CDAF63] text-[#CDAF63]" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "Service impeccable ! La transparence financière et le reporting mensuel me permettent de suivre facilement mes revenus locatifs."
                </p>
                <p className="text-sm text-muted-foreground mb-6 bg-[#CDAF63]/10 p-3 rounded">
                  <span className="font-semibold">Résultat :</span> Taux d'occupation 92% | Formule Standard
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                    SB
                  </div>
                  <div>
                    <p className="font-semibold">Sophie Bernard</p>
                    <p className="text-sm text-muted-foreground">Propriétaire à Émerainville</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#CDAF63] text-[#CDAF63]" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "L'équipe est très réactive. Mon logement est toujours impeccable et mes voyageurs sont ravis. Formule Premium au top !"
                </p>
                <p className="text-sm text-muted-foreground mb-6 bg-[#CDAF63]/10 p-3 rounded">
                  <span className="font-semibold">Résultat :</span> 4.9/5 avis clients | Formule Premium
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                    PD
                  </div>
                  <div>
                    <p className="font-semibold">Pierre Dubois</p>
                    <p className="text-sm text-muted-foreground">Propriétaire à Roissy-en-Brie</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Témoignages supplémentaires */}
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#CDAF63] text-[#CDAF63]" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "Excellente gestion ! Mes deux appartements sont toujours loués et bien entretenus. Goo-Home m'a libéré du stress administratif."
                </p>
                <p className="text-sm text-muted-foreground mb-6 bg-[#CDAF63]/10 p-3 rounded">
                  <span className="font-semibold">Résultat :</span> 2 biens gérés | Formule Luxe
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                    MR
                  </div>
                  <div>
                    <p className="font-semibold">Marie Rousseau</p>
                    <p className="text-sm text-muted-foreground">Propriétaire à Torcy</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#CDAF63] text-[#CDAF63]" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "Professionnels de haut niveau ! Leurs services de transfert Goo-VTC et blanchisserie premium font la différence. Mes voyageurs adorent."
                </p>
                <p className="text-sm text-muted-foreground mb-6 bg-[#CDAF63]/10 p-3 rounded">
                  <span className="font-semibold">Résultat :</span> 5/5 avis Airbnb | Formule Premium
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                    LG
                  </div>
                  <div>
                    <p className="font-semibold">Laurent Gérard</p>
                    <p className="text-sm text-muted-foreground">Propriétaire à Champs-sur-Marne</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#CDAF63] text-[#CDAF63]" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "Depuis que j'ai confié mon bien à Goo-Home, je dors tranquille. Tout est géré de manière professionnelle et transparente."
                </p>
                <p className="text-sm text-muted-foreground mb-6 bg-[#CDAF63]/10 p-3 rounded">
                  <span className="font-semibold">Résultat :</span> Zéro problème | Formule Standard
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                    NP
                  </div>
                  <div>
                    <p className="font-semibold">Nathalie Petit</p>
                    <p className="text-sm text-muted-foreground">Propriétaire à Val d'Europe</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section 
        id="contact" 
        className="py-20 bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: "url(/contact-bg.jpg)" }}
      >
        <div className="absolute inset-0 bg-[#1e3a5f]/90"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12 text-white">
              <h2 className="text-4xl font-bold mb-4">Contactez-Nous</h2>
              <p className="text-lg text-white/90">
                Prêt à optimiser la gestion de votre location ? Demandez votre devis gratuit
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Formulaire */}
              <Card>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Nom complet *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="votre@email.fr"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        Téléphone *
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="07 56 87 62 79"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Parlez-nous de votre bien et de vos besoins..."
                        rows={4}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-[#1e3a5f] hover:bg-[#2d5080] text-white"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Envoi en cours..." : "Envoyer ma demande"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Informations de contact */}
              <div className="text-white space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Nos Coordonnées</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-white/10 p-3 rounded-lg">
                        <Phone className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Téléphone</p>
                        <p className="text-white/80">+33 7 56 87 62 79</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-white/10 p-3 rounded-lg">
                        <Mail className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Email</p>
                        <p className="text-white/80">ghconciergerie01@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-white/10 p-3 rounded-lg">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Adresse</p>
                        <p className="text-white/80">2 rue du Pré des Aulnes</p>
                        <p className="text-white/80">77340 Pontault-Combault</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-white/10 p-3 rounded-lg">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Disponibilité</p>
                        <p className="text-white/80">7 jours sur 7</p>
                        <p className="text-white/80">Service client premium</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 p-6 rounded-lg">
                  <h4 className="font-bold text-lg mb-3">Zone d'intervention</h4>
                  <p className="text-white/90">
                    Pontault-Combault • Marne-la-Vallée • Val d'Europe • Torcy • Roissy-en-Brie • Champs-sur-Marne • Émerainville et toute la Seine-et-Marne
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
