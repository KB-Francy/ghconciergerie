import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileText, BarChart3, Menu, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface Message {
  id: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: string;
  createdAt: string;
  tags?: string[];
}

export default function Reports() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    read: 0,
    replied: 0,
  });

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      setLoading(true);
      // Simulation de données pour le démo - remplacez par votre API réelle
      const mockMessages: Message[] = [
        {
          id: 1,
          name: "Jean Dupont",
          email: "jean.dupont@email.com",
          phone: "01 23 45 67 89",
          message: "Bonjour, je souhaiterais obtenir un devis pour un ménage régulier.",
          status: "new",
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          name: "Marie Martin",
          email: "marie.martin@email.com",
          message: "Merci pour votre service, tout s'est très bien passé !",
          status: "replied",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: 3,
          name: "Pierre Lambert",
          email: "p.lambert@email.com",
          phone: "06 12 34 56 78",
          message: "Question concernant vos tarifs pour la garde d'animaux.",
          status: "read",
          createdAt: new Date(Date.now() - 172800000).toISOString(),
        },
      ];

      // Utilisez cette ligne pour votre API réelle :
      // const response = await fetch("/api/trpc/contact.getMessages");
      // const data = await response.json();
      // const msgs = Array.isArray(data.result?.data) ? data.result.data : [];

      setMessages(mockMessages);
      calculateStats(mockMessages);
      
    } catch (error) {
      console.error("Erreur:", error);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (msgs: Message[]) => {
    setStats({
      total: msgs.length,
      new: msgs.filter((m) => m.status === "new").length,
      read: msgs.filter((m) => m.status === "read").length,
      replied: msgs.filter((m) => m.status === "replied").length,
    });
  };

  const exportToCSV = () => {
    if (!Array.isArray(messages) || messages.length === 0) {
      alert("Aucun message à exporter");
      return;
    }

    const headers = ["Nom", "Email", "Téléphone", "Message", "Statut", "Date"];
    const rows = messages.map((m) => [
      m.name,
      m.email,
      m.phone || "",
      m.message.replace(/"/g, '""'),
      m.status,
      new Date(m.createdAt).toLocaleDateString("fr-FR"),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `messages-${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportToPDF = async () => {
    if (!Array.isArray(messages) || messages.length === 0) {
      alert("Aucun message à exporter");
      return;
    }

    try {
      const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Rapport Messages - Goo-Home</title>
  <style>
    body { 
      font-family: Arial, sans-serif; 
      margin: 20px; 
      line-height: 1.4;
    }
    .header { 
      text-align: center; 
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #1e3a5f;
    }
    h1 { 
      color: #1e3a5f; 
      margin-bottom: 10px;
    }
    .date { 
      color: #666; 
      font-size: 14px;
    }
    .stats-grid { 
      display: grid; 
      grid-template-columns: repeat(4, 1fr);
      gap: 15px; 
      margin: 25px 0; 
    }
    .stat-card { 
      padding: 15px; 
      border: 1px solid #ddd; 
      border-radius: 8px;
      text-align: center;
      background: #f9f9f9;
    }
    .stat-number { 
      font-size: 24px; 
      font-weight: bold; 
      color: #1e3a5f;
      margin-bottom: 5px;
    }
    .stat-label { 
      font-size: 12px; 
      color: #666; 
      text-transform: uppercase;
    }
    table { 
      width: 100%; 
      border-collapse: collapse; 
      margin-top: 20px; 
      font-size: 12px;
    }
    th, td { 
      border: 1px solid #ddd; 
      padding: 10px; 
      text-align: left; 
    }
    th { 
      background-color: #CDAF63; 
      color: white; 
      font-weight: bold;
    }
    tr:nth-child(even) {
      background-color: #f8f9fa;
    }
    .status-new { background-color: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 12px; font-size: 11px; }
    .status-read { background-color: #fef3c7; color: #92400e; padding: 4px 8px; border-radius: 12px; font-size: 11px; }
    .status-replied { background-color: #d1fae5; color: #065f46; padding: 4px 8px; border-radius: 12px; font-size: 11px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>Rapport d'Activité - Goo-Home Conciergerie</h1>
    <p class="date">Généré le ${new Date().toLocaleDateString("fr-FR")} à ${new Date().toLocaleTimeString("fr-FR")}</p>
  </div>
  
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-number">${stats.total}</div>
      <div class="stat-label">Messages totaux</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${stats.new}</div>
      <div class="stat-label">Nouveaux</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${stats.read}</div>
      <div class="stat-label">Lus</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${stats.replied}</div>
      <div class="stat-label">Répondus</div>
    </div>
  </div>

  <h2>Détail des Messages (${messages.length})</h2>
  <table>
    <thead>
      <tr>
        <th>Nom</th>
        <th>Email</th>
        <th>Téléphone</th>
        <th>Message</th>
        <th>Statut</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      ${messages
        .map(
          (m) => `
      <tr>
        <td>${m.name}</td>
        <td>${m.email}</td>
        <td>${m.phone || 'N/A'}</td>
        <td>${m.message.substring(0, 80)}${m.message.length > 80 ? '...' : ''}</td>
        <td><span class="status-${m.status}">${m.status}</span></td>
        <td>${new Date(m.createdAt).toLocaleDateString("fr-FR")}</td>
      </tr>
      `
        )
        .join("")}
    </tbody>
  </table>
</body>
</html>
      `;

      const blob = new Blob([htmlContent], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `rapport-${new Date().toISOString().split("T")[0]}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

    } catch (error) {
      console.error("Erreur lors de l'export:", error);
      alert("Erreur lors de l'exportation");
    }
  };

  const filteredMessages = messages.filter((msg) => {
    const messageDate = new Date(msg.createdAt);
    const fromDate = dateFrom ? new Date(dateFrom) : null;
    const toDate = dateTo ? new Date(dateTo) : null;

    if (fromDate && messageDate < fromDate) return false;
    if (toDate && messageDate > toDate) return false;
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#1e3a5f] mb-2">Rapports d'Activité</h1>
          <p className="text-gray-600">Consultez vos statistiques et exportez vos données</p>
        </div>

        {/* Filtres */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filtres</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Du
                </label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#CDAF63]"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Au
                </label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#CDAF63]"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistiques */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#1e3a5f]">
                  {stats.total}
                </div>
                <p className="text-sm text-gray-600">Messages totaux</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-500">
                  {stats.new}
                </div>
                <p className="text-sm text-gray-600">Nouveaux</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-500">
                  {stats.read}
                </div>
                <p className="text-sm text-gray-600">Lus</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-green-500">
                  {stats.replied}
                </div>
                <p className="text-sm text-gray-600">Répondus</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Export */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Exporter les Données
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={exportToCSV}
                className="bg-[#CDAF63] hover:bg-[#b89a50] text-[#1e3a5f] flex-1"
                disabled={loading || messages.length === 0}
              >
                <FileText className="h-4 w-4 mr-2" />
                Exporter en CSV
              </Button>
              <Button
                onClick={exportToPDF}
                className="bg-[#1e3a5f] hover:bg-[#152a45] text-white flex-1"
                disabled={loading || messages.length === 0}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Exporter en HTML
              </Button>
            </div>
            <p className="text-sm text-gray-600">
              Téléchargez vos données pour archivage ou analyse externe
            </p>
          </CardContent>
        </Card>

        {/* Tableau des messages */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Historique des Messages</CardTitle>
            <Button
              onClick={loadMessages}
              variant="outline"
              size="sm"
              disabled={loading}
            >
              {loading ? "Chargement..." : "Actualiser"}
            </Button>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#CDAF63] mx-auto"></div>
                <p className="text-gray-500 mt-2">Chargement des messages...</p>
              </div>
            ) : filteredMessages.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                {messages.length === 0 ? "Aucun message" : "Aucun message correspondant aux filtres"}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="text-left py-3 px-2 font-medium">Nom</th>
                      <th className="text-left py-3 px-2 font-medium">Email</th>
                      <th className="text-left py-3 px-2 font-medium">Message</th>
                      <th className="text-left py-3 px-2 font-medium">Statut</th>
                      <th className="text-left py-3 px-2 font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMessages.map((msg) => (
                      <tr key={msg.id} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-2">{msg.name}</td>
                        <td className="py-3 px-2">{msg.email}</td>
                        <td className="py-3 px-2 max-w-xs truncate" title={msg.message}>
                          {msg.message}
                        </td>
                        <td className="py-3 px-2">
                          <span
                            className={`px-2 py-1 text-xs rounded-full capitalize ${
                              msg.status === "new"
                                ? "bg-blue-100 text-blue-700"
                                : msg.status === "read"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {msg.status}
                          </span>
                        </td>
                        <td className="py-3 px-2 whitespace-nowrap">
                          {new Date(msg.createdAt).toLocaleDateString("fr-FR")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
