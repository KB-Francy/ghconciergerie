import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: "1",
    category: "Commissions et Tarifs",
    question: "Comment sont calculées les commissions ?",
    answer: "Les commissions sont calculées sur la base du montant brut de chaque réservation encaissée. Elles incluent la gestion complète, la TVA (10%), et sont prélevées automatiquement à chaque paiement. Par exemple, pour une réservation de 1 900 € : Formule Standard (20%) = 380 €, Formule Premium (22%) = 418 €, Formule Luxe (24%) = 456 €."
  },
  {
    id: "2",
    category: "Commissions et Tarifs",
    question: "Y a-t-il des frais fixes mensuels ?",
    answer: "Non, Goo-Home fonctionne uniquement sur la base d'une rémunération au résultat. Vous ne payez que lorsque vous générez des revenus. Aucun frais fixe, aucun abonnement caché. Plus vous louez, plus vous gagnez !"
  },
  {
    id: "3",
    category: "Commissions et Tarifs",
    question: "Puis-je changer de formule après l'inscription ?",
    answer: "Oui, absolument ! Vous pouvez passer d'une formule à une autre à tout moment selon vos besoins. Par exemple, commencer en Standard et upgrader en Premium pour bénéficier des transferts Goo-VTC inclus. Contactez-nous pour effectuer le changement."
  },
  {
    id: "4",
    category: "Commissions et Tarifs",
    question: "Quels sont les coûts des options supplémentaires ?",
    answer: "Les options supplémentaires sont facturées à la carte : Blanchisserie premium (à partir de 35 € / séjour), Maintenance technique (25-50 € / intervention), Transfert Goo-VTC (à partir de 45 € / trajet), Photographie HD (à partir de 120 €). Ces services sont optionnels et facturés uniquement si vous les utilisez."
  },
  {
    id: "5",
    category: "Inscription et Processus",
    question: "Comment m'inscrire à Goo-Home Conciergerie ?",
    answer: "L'inscription est simple et gratuite. Remplissez le formulaire de contact sur notre site en précisant le type de bien, sa localisation et la formule souhaitée. Notre équipe vous contactera dans les 24h pour finaliser votre dossier et répondre à vos questions."
  },
  {
    id: "6",
    category: "Inscription et Processus",
    question: "Quels documents dois-je fournir pour m'inscrire ?",
    answer: "Vous devez fournir : une pièce d'identité, un justificatif de domicile, les documents de propriété du bien (acte de vente ou bail), et des photos du logement. Ces documents nous permettent de vérifier la conformité de votre bien et de mettre en place la gestion."
  },
  {
    id: "7",
    category: "Inscription et Processus",
    question: "Combien de temps faut-il pour démarrer la gestion ?",
    answer: "Une fois votre dossier validé (3-5 jours), nous mettons en place la gestion complète : création des annonces, mise en ligne sur les plateformes, photos professionnelles si nécessaire. Les premières réservations peuvent arriver dans les 1-2 semaines selon la saison et la localisation."
  },
  {
    id: "8",
    category: "Paiements et Revenus",
    question: "Quand reçois-je mes revenus ?",
    answer: "Les revenus sont versés automatiquement chaque mois, généralement entre le 5 et le 10 du mois suivant. Par exemple, les réservations de janvier sont versées début février, déduction faite de la commission. Vous recevez un reporting détaillé avec chaque versement."
  },
  {
    id: "9",
    category: "Paiements et Revenus",
    question: "Comment sont gérés les paiements des voyageurs ?",
    answer: "Les voyageurs paient directement via les plateformes Airbnb, Booking, ou Abritel. Goo-Home encaisse les fonds, déduit sa commission, et vous verse le solde net. Vous n'avez aucune gestion bancaire à faire, tout est automatisé et transparent."
  },
  {
    id: "10",
    category: "Paiements et Revenus",
    question: "Puis-je voir mes revenus en temps réel ?",
    answer: "Oui ! Vous avez accès à un tableau de bord personnel où vous pouvez consulter en temps réel : les réservations en cours, les revenus générés, les commissions prélevées, et l'historique complet de vos transactions. Transparence totale garantie."
  },
  {
    id: "11",
    category: "Services Inclus",
    question: "Qu'est-ce qui est inclus dans la Formule Standard ?",
    answer: "La Formule Standard (20%) inclut : gestion complète des réservations, accueil et check-in/out, ménage professionnel, linge fourni et entretenu, assistance aux voyageurs, gestion des annonces sur Airbnb/Booking/Abritel, et reporting mensuel."
  },
  {
    id: "12",
    category: "Services Inclus",
    question: "Quels sont les avantages de la Formule Premium ?",
    answer: "La Formule Premium (22%) inclut tous les services Standard PLUS : accueil bilingue FR/EN, transferts Goo-VTC inclus, suivi qualité renforcé avec inspections régulières, et reporting détaillé. Idéale pour maximiser l'expérience client et les avis positifs."
  },
  {
    id: "13",
    category: "Services Inclus",
    question: "Qu'offre la Formule Luxe ?",
    answer: "La Formule Luxe (24%) est notre offre premium incluant tous les services Premium PLUS : intendance complète (réapprovisionnement, décoration), préparation VIP du logement, assistance dédiée propriétaire avec contact direct, et reporting personnalisé. Parfait pour les biens haut de gamme."
  },
  {
    id: "14",
    category: "Services Inclus",
    question: "Goo-Home gère-t-elle les annonces sur les plateformes ?",
    answer: "Oui, nous gérons complètement vos annonces sur Airbnb, Booking, et Abritel. Nous créons les descriptions optimisées, téléchargeons les photos, fixons les tarifs compétitifs, et gérons les calendriers. Vous n'avez rien à faire."
  },
  {
    id: "15",
    category: "Résiliation et Flexibilité",
    question: "Puis-je résilier mon contrat à tout moment ?",
    answer: "Oui, vous pouvez résilier votre contrat sans engagement à long terme. Un préavis de 30 jours est demandé pour permettre la transition. Après résiliation, vous conservez tous vos revenus accumulés et Goo-Home vous remet l'accès complet à vos annonces."
  },
  {
    id: "16",
    category: "Résiliation et Flexibilité",
    question: "Que se passe-t-il si je veux reprendre la gestion moi-même ?",
    answer: "Pas de problème ! Lors de la résiliation, nous vous transférons toutes les informations nécessaires : historique des réservations, contacts des voyageurs, photos, descriptions optimisées. Vous pouvez continuer seul ou changer de prestataire sans perte de données."
  },
  {
    id: "17",
    category: "Zone d'Intervention",
    question: "Dans quelles zones intervenez-vous ?",
    answer: "Goo-Home intervient principalement en Seine-et-Marne, notamment à Pontault-Combault, Émerainville, Torcy, Champs-sur-Marne, Roissy-en-Brie, et Val d'Europe. Nous desservons aussi les communes limitrophes. Contactez-nous pour vérifier si votre localisation est couverte."
  },
  {
    id: "18",
    category: "Zone d'Intervention",
    question: "Acceptez-vous les biens en Île-de-France en dehors de la Seine-et-Marne ?",
    answer: "Actuellement, nous nous concentrons sur la Seine-et-Marne pour assurer une qualité de service optimale. Pour les demandes en dehors de cette zone, contactez-nous directement pour discuter des possibilités."
  },
  {
    id: "19",
    category: "Questions Générales",
    question: "Quel type de bien pouvez-vous gérer ?",
    answer: "Nous gérons tous types de biens : appartements, studios, maisons, villas, T2, T3+. Le bien doit être en bon état, conforme aux normes de sécurité, et adapté à la location meublée ou courte durée. Nos équipes inspectent le bien avant de démarrer."
  },
  {
    id: "20",
    category: "Questions Générales",
    question: "Que faire en cas de problème ou de réclamation ?",
    answer: "Notre équipe est disponible 7j/7 pour résoudre les problèmes. Vous avez un contact direct avec votre gestionnaire qui traite les réclamations en priorité. Nous garantissons une résolution rapide et professionnelle de tout incident."
  }
];

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");

  useEffect(() => {
    // Ajouter le schema JSON pour les données structurées FAQ
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqItems.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    });
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const categories = ["Tous", ...Array.from(new Set(faqItems.map(item => item.category)))];
  const filteredItems = selectedCategory === "Tous" 
    ? faqItems 
    : faqItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1e3a5f] to-[#1e3a5f]/80 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Questions Fréquentes</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Trouvez les réponses à vos questions sur Goo-Home Conciergerie, nos services et nos tarifs
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-[#CDAF63] text-[#1e3a5f]"
                    : "bg-gray-100 text-[#1e3a5f] hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="max-w-3xl mx-auto space-y-4">
            {filteredItems.map(item => (
              <div
                key={item.id}
                className="border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                  className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors"
                >
                  <div className="text-left">
                    <p className="text-sm text-[#CDAF63] font-semibold mb-1">{item.category}</p>
                    <h3 className="text-lg font-semibold text-[#1e3a5f]">{item.question}</h3>
                  </div>
                  <ChevronDown
                    className={`h-6 w-6 text-[#CDAF63] flex-shrink-0 transition-transform ${
                      expandedId === item.id ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {expandedId === item.id && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-border">
                    <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-gradient-to-r from-[#1e3a5f] to-[#1e3a5f]/80 rounded-lg p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Vous n'avez pas trouvé votre réponse ?</h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Notre équipe est disponible pour répondre à toutes vos questions. Contactez-nous directement !
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+33756876279" className="inline-block">
                <Button size="lg" className="bg-[#CDAF63] hover:bg-[#b89a50] text-[#1e3a5f] font-semibold">
                  📞 Appelez-nous
                </Button>
              </a>
              <a href="mailto:ghconciergerie01@gmail.com" className="inline-block">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  ✉️ Envoyez un email
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
