import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageSquare, Users, TrendingUp, Plus, Edit, Trash2, X } from "lucide-react";
import { useLocation } from "wouter";

interface Proprietaire {
  id: number;
  name: string;
  email: string;
  phone?: string;
  formule: "standard" | "premium" | "luxe";
  notificationEmail: string;
  notificationsEnabled: boolean;
  createdAt: string;
}

interface Stats {
  totalMessages: number;
  totalProprietaires: number;
  totalDevis: number;
  conversionRate: number;
}

export default function Admin() {
  const [, navigate] = useLocation();
  const [proprietaires, setProprietaires] = useState<Proprietaire[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalMessages: 0,
    totalProprietaires: 0,
    totalDevis: 0,
    conversionRate: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    phone: string;
    formule: "standard" | "premium" | "luxe";
    notificationEmail: string;
  }>({
    name: "",
    email: "",
    phone: "",
    formule: "standard",
    notificationEmail: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [propsRes, statsRes] = await Promise.all([
        fetch("/api/trpc/admin.getProprietaires"),
        fetch("/api/trpc/admin.getStats"),
      ]);

      if (propsRes.ok) {
        const propsData = await propsRes.json();
        setProprietaires(propsData.result?.data || []);
      }

      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData.result?.data || {});
      }
    } catch (error) {
      console.error("Erreur lors du chargement:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        await fetch("/api/trpc/admin.updateProprietaire", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ json: { id: editingId, ...formData } }),
        });
      } else {
        await fetch("/api/trpc/admin.addProprietaire", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ json: formData }),
        });
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        formule: "standard",
        notificationEmail: "",
      });
      setEditingId(null);
      setShowForm(false);
      loadData();
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  const handleEdit = (prop: Proprietaire) => {
    setFormData({
      name: prop.name,
      email: prop.email,
      phone: prop.phone || "",
      formule: prop.formule,
      notificationEmail: prop.notificationEmail,
    });
    setEditingId(prop.id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce propriétaire ?")) {
      try {
        await fetch("/api/trpc/admin.deleteProprietaire", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ json: { id } }),
        });
        loadData();
      } catch (error) {
        console.error("Erreur:", error);
      }
    }
  };

  const getFormuleColor = (formule: string) => {
    switch (formule) {
      case "standard":
        return "bg-blue-50 text-blue-700";
      case "premium":
        return "bg-[#CDAF63]/10 text-[#CDAF63]";
      case "luxe":
        return "bg-purple-50 text-purple-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Chargement...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#1e3a5f] mb-2">Admin Panel</h1>
          <p className="text-gray-600">Gérez les propriétaires et consultez les statistiques globales</p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <MessageSquare className="h-8 w-8 text-[#1e3a5f] mx-auto mb-2" />
                <div className="text-3xl font-bold text-[#1e3a5f]">{stats.totalMessages}</div>
                <p className="text-sm text-gray-600">Messages totaux</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <Users className="h-8 w-8 text-[#CDAF63] mx-auto mb-2" />
                <div className="text-3xl font-bold text-[#CDAF63]">{stats.totalProprietaires}</div>
                <p className="text-sm text-gray-600">Propriétaires</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <div className="text-3xl font-bold text-green-500">{stats.totalDevis}</div>
                <p className="text-sm text-gray-600">Devis demandés</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <TrendingUp className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <div className="text-3xl font-bold text-blue-500">{stats.conversionRate}%</div>
                <p className="text-sm text-gray-600">Taux de conversion</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Propriétaires ({proprietaires.length})</CardTitle>
                <Button
                  size="sm"
                  className="bg-[#CDAF63] hover:bg-[#b89a50] text-[#1e3a5f]"
                  onClick={() => {
                    setEditingId(null);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      formule: "standard",
                      notificationEmail: "",
                    });
                    setShowForm(true);
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter
                </Button>
              </CardHeader>
              <CardContent>
                {proprietaires.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Aucun propriétaire</p>
                ) : (
                  <div className="space-y-3">
                    {proprietaires.map((prop) => (
                      <div
                        key={prop.id}
                        className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-[#1e3a5f]">{prop.name}</p>
                            <p className="text-sm text-gray-600">{prop.email}</p>
                            {prop.phone && <p className="text-sm text-gray-600">{prop.phone}</p>}
                            <div className="flex items-center gap-2 mt-2">
                              <span className={`px-2 py-1 text-xs rounded-full ${getFormuleColor(prop.formule)}`}>
                                {prop.formule.toUpperCase()}
                              </span>
                              {prop.notificationsEnabled && (
                                <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                                  Notifications ON
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex gap-2 ml-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(prop)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDelete(prop.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            {showForm && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">
                    {editingId ? "Modifier propriétaire" : "Ajouter propriétaire"}
                  </CardTitle>
                  <button onClick={() => setShowForm(false)}>
                    <X className="h-5 w-5" />
                  </button>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-gray-700">Nom</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700">Email</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700">Téléphone</label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700">Formule</label>
                      <select
                        value={formData.formule}
                        onChange={(e) =>
                          setFormData({ ...formData, formule: e.target.value as "standard" | "premium" | "luxe" })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      >
                        <option value="standard">Standard (20%)</option>
                        <option value="premium">Premium (22%)</option>
                        <option value="luxe">Luxe (24%)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700">Email de notification</label>
                      <Input
                        type="email"
                        value={formData.notificationEmail}
                        onChange={(e) =>
                          setFormData({ ...formData, notificationEmail: e.target.value })
                        }
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-[#CDAF63] hover:bg-[#b89a50] text-[#1e3a5f]">
                      {editingId ? "Mettre à jour" : "Ajouter"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
