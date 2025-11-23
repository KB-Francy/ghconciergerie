import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";
import { DollarSign, TrendingUp, Home, MapPin } from "lucide-react";

interface DevisData {
  name: string;
  email: string;
  phone: string;
  propertyType: "studio" | "t2" | "t3" | "t4" | "villa";
  location: string;
  monthlyRent: number;
  occupancyRate: number;
  formula: "standard" | "premium" | "luxe";
}

const FORMULAS = {
  standard: { name: "Standard", commission: 20, color: "bg-blue-50" },
  premium: { name: "Premium", commission: 22, color: "bg-purple-50" },
  luxe: { name: "Luxe", commission: 24, color: "bg-amber-50" },
};

const PROPERTY_TYPES = {
  studio: "Studio",
  t2: "T2 (2 pièces)",
  t3: "T3 (3 pièces)",
  t4: "T4 (4 pièces)",
  villa: "Villa",
};

export default function Devis() {
  const [formData, setFormData] = useState<DevisData>({
    name: "",
    email: "",
    phone: "",
    propertyType: "t2",
    location: "",
    monthlyRent: 1500,
    occupancyRate: 80,
    formula: "premium",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculs de revenus
  const monthlyRevenue = formData.monthlyRent * (formData.occupancyRate / 100);
  const annualRevenue = monthlyRevenue * 12;

  const calculateNetRevenue = (formula: "standard" | "premium" | "luxe") => {
    const commission = FORMULAS[formula].commission;
    const monthlyNet = monthlyRevenue * (1 - commission / 100);
    const annualNet = monthlyNet * 12;
    return { monthlyNet, annualNet };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/trpc/contact.submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          json: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: `Demande de devis - ${PROPERTY_TYPES[formData.propertyType]} à ${formData.location}\nLoyer: ${formData.monthlyRent}€/mois\nTaux d'occupation: ${formData.occupancyRate}%\nFormule: ${FORMULAS[formData.formula].name}`,
          },
        }),
      });

      if (response.ok) {
        toast.success("Votre demande de devis a été envoyée avec succès!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          propertyType: "t2",
          location: "",
          monthlyRent: 1500,
          occupancyRate: 80,
          formula: "premium",
        });
      } else {
        toast.error("Une erreur est survenue. Veuillez réessayer.");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1e3a5f] mb-4">Demande de Devis</h1>
          <p className="text-lg text-gray-600">
            Calculez vos revenus potentiels et recevez un devis personnalisé
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Formulaire */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Vos Informations</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Informations personnelles */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-[#1e3a5f]">Vos Coordonnées</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Nom *</label>
                        <Input
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Votre nom"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email *</label>
                        <Input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="votre@email.fr"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Téléphone *</label>
                      <Input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="07 56 87 62 79"
                      />
                    </div>
                  </div>

                  {/* Informations du bien */}
                  <div className="space-y-4 border-t pt-6">
                    <h3 className="font-semibold text-[#1e3a5f]">Votre Bien</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Type de bien *</label>
                        <select
                          required
                          value={formData.propertyType}
                          onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                        >
                          {Object.entries(PROPERTY_TYPES).map(([key, value]) => (
                            <option key={key} value={key}>
                              {value}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Localisation *</label>
                        <Input
                          required
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          placeholder="Pontault-Combault, Paris, etc."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Revenus */}
                  <div className="space-y-4 border-t pt-6">
                    <h3 className="font-semibold text-[#1e3a5f]">Revenus Estimés</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Loyer mensuel (€) *
                        </label>
                        <Input
                          required
                          type="number"
                          min="100"
                          value={formData.monthlyRent}
                          onChange={(e) => setFormData({ ...formData, monthlyRent: Number(e.target.value) })}
                          placeholder="1500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Taux d'occupation (%) *
                        </label>
                        <Input
                          required
                          type="number"
                          min="0"
                          max="100"
                          value={formData.occupancyRate}
                          onChange={(e) => setFormData({ ...formData, occupancyRate: Number(e.target.value) })}
                          placeholder="80"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Formule */}
                  <div className="space-y-4 border-t pt-6">
                    <h3 className="font-semibold text-[#1e3a5f]">Choisir une Formule</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      {Object.entries(FORMULAS).map(([key, formula]) => (
                        <div
                          key={key}
                          onClick={() => setFormData({ ...formData, formula: key as any })}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                            formData.formula === key
                              ? "border-[#1e3a5f] bg-[#1e3a5f]/5"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <p className="font-semibold text-[#1e3a5f]">{formula.name}</p>
                          <p className="text-2xl font-bold text-[#CDAF63]">{formula.commission}%</p>
                          <p className="text-sm text-gray-600">Commission</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#1e3a5f] hover:bg-[#2d5080] text-white"
                    size="lg"
                  >
                    {isSubmitting ? "Envoi en cours..." : "Recevoir mon devis"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Résumé des revenus */}
          <div className="space-y-6">
            {/* Revenus bruts */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Revenus Bruts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Par mois</p>
                  <p className="text-3xl font-bold text-[#1e3a5f]">
                    {monthlyRevenue.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}
                  </p>
                </div>
                <div className="border-t pt-4">
                  <p className="text-sm text-gray-600">Par an</p>
                  <p className="text-2xl font-bold text-[#CDAF63]">
                    {annualRevenue.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Comparaison des formules */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Revenus Nets
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {Object.entries(FORMULAS).map(([key, formula]) => {
                  const { monthlyNet, annualNet } = calculateNetRevenue(key as any);
                  const isSelected = formData.formula === key;
                  return (
                    <div
                      key={key}
                      className={`p-3 rounded-lg ${isSelected ? formula.color : "bg-gray-50"} border ${
                        isSelected ? "border-[#1e3a5f]" : "border-gray-200"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-[#1e3a5f]">{formula.name}</p>
                          <p className="text-xs text-gray-600">{formula.commission}% de commission</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-[#1e3a5f]">
                            {monthlyNet.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}/mois
                          </p>
                          <p className="text-xs text-gray-600">
                            {annualNet.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}/an
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Résumé */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Home className="h-5 w-5" />
                  Résumé
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Type de bien:</span>
                  <span className="font-semibold">{PROPERTY_TYPES[formData.propertyType]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Localisation:</span>
                  <span className="font-semibold">{formData.location || "-"}</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="text-gray-600">Loyer/mois:</span>
                  <span className="font-semibold">
                    {formData.monthlyRent.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Occupation:</span>
                  <span className="font-semibold">{formData.occupancyRate}%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
