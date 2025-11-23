'use client';

import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Mail, MessageSquare, CheckCircle2, Clock, Search } from "lucide-react";

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: "new" | "read" | "replied";
  createdAt: string;
}

export default function Dashboard() {
  const { user, isAuthenticated, loading } = useAuth();
  const [, navigate] = useLocation();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<ContactMessage[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "new" | "read" | "replied">("all");
  const [sortBy, setSortBy] = useState<"date-desc" | "date-asc" | "status" | "name">("date-desc");
  const [requestType, setRequestType] = useState<"all" | "contact" | "devis">("all");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [isLoadingMessages, setIsLoadingMessages] = useState(true);

  const getRequestType = (message: string): "contact" | "devis" => {
    if (message.toLowerCase().includes("devis") || message.toLowerCase().includes("demande de devis")) {
      return "devis";
    }
    return "contact";
  };

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, loading, navigate]);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        setIsLoadingMessages(true);
        const response = await fetch("/api/trpc/contact.getMessages");
        if (response.ok) {
          const data = await response.json();
          setMessages(data.result?.data || []);
        }
      } catch (error) {
        console.error("Erreur lors du chargement des messages:", error);
      } finally {
        setIsLoadingMessages(false);
      }
    };

    if (isAuthenticated) {
      loadMessages();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!Array.isArray(messages)) {
      setFilteredMessages([]);
      return;
    }

    let filtered = messages;

    if (statusFilter !== "all") {
      filtered = filtered.filter(msg => msg.status === statusFilter);
    }

    if (requestType !== "all") {
      filtered = filtered.filter(msg => getRequestType(msg.message) === requestType);
    }

    if (searchTerm) {
      filtered = filtered.filter(msg =>
        msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "date-desc":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "date-asc":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "status":
          return a.status.localeCompare(b.status);
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredMessages(sorted);
  }, [messages, statusFilter, searchTerm, sortBy, requestType]);

  const markAsRead = async (id: number) => {
    try {
      await fetch("/api/trpc/contact.updateStatus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ json: { id, status: "read" } }),
      });
      if (Array.isArray(messages)) {
        setMessages(messages.map(msg => msg.id === id ? { ...msg, status: "read" } : msg));
      }
      if (selectedMessage?.id === id) {
        setSelectedMessage({ ...selectedMessage, status: "read" });
      }
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  const markAsReplied = async (id: number) => {
    try {
      await fetch("/api/trpc/contact.updateStatus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ json: { id, status: "replied" } }),
      });
      if (Array.isArray(messages)) {
        setMessages(messages.map(msg => msg.id === id ? { ...msg, status: "replied" } : msg));
      }
      if (selectedMessage?.id === id) {
        setSelectedMessage({ ...selectedMessage, status: "replied" });
      }
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-yellow-100 text-yellow-800";
      case "read":
        return "bg-blue-100 text-blue-800";
      case "replied":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "new":
        return "Nouveau";
      case "read":
        return "Lu";
      case "replied":
        return "Répondu";
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#CDAF63] mx-auto"></div>
          <p className="text-gray-600 mt-4">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const stats = {
    total: Array.isArray(messages) ? messages.length : 0,
    new: Array.isArray(messages) ? messages.filter(m => m.status === "new").length : 0,
    read: Array.isArray(messages) ? messages.filter(m => m.status === "read").length : 0,
    replied: Array.isArray(messages) ? messages.filter(m => m.status === "replied").length : 0,
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-2">Dashboard Propriétaire</h1>
          <p className="text-gray-600">Bienvenue {user?.name}, gérez vos messages et demandes de devis</p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <MessageSquare className="h-8 w-8 text-[#1e3a5f] mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-[#1e3a5f]">{stats.total}</div>
                <p className="text-sm text-gray-600">Messages totaux</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <Clock className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-yellow-500">{stats.new}</div>
                <p className="text-sm text-gray-600">Nouveaux</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <Mail className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-blue-500">{stats.read}</div>
                <p className="text-sm text-gray-600">Lus</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <CheckCircle2 className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-green-500">{stats.replied}</div>
                <p className="text-sm text-gray-600">Répondus</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtres et recherche */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Rechercher par nom, email ou message..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Statut</label>
                  <div className="flex flex-wrap gap-2">
                    {(["all", "new", "read", "replied"] as const).map((status) => (
                      <Button
                        key={status}
                        size="sm"
                        variant={statusFilter === status ? "default" : "outline"}
                        onClick={() => setStatusFilter(status)}
                      >
                        {status === "all" ? "Tous" : getStatusText(status)}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Type de demande</label>
                  <div className="flex flex-wrap gap-2">
                    {(["all", "contact", "devis"] as const).map((type) => (
                      <Button
                        key={type}
                        size="sm"
                        variant={requestType === type ? "default" : "outline"}
                        onClick={() => setRequestType(type)}
                      >
                        {type === "all" ? "Tous" : type === "devis" ? "Devis" : "Contact"}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Trier par</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="date-desc">Date (récent)</option>
                    <option value="date-asc">Date (ancien)</option>
                    <option value="status">Statut</option>
                    <option value="name">Nom</option>
                  </select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contenu principal */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Liste des messages */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Messages ({filteredMessages.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoadingMessages ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#CDAF63] mx-auto"></div>
                    <p className="text-gray-600 mt-2">Chargement des messages...</p>
                  </div>
                ) : filteredMessages.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-600">Aucun message trouvé</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredMessages.map((msg) => (
                      <div
                        key={msg.id}
                        onClick={() => setSelectedMessage(msg)}
                        className={`p-4 border rounded-lg cursor-pointer transition ${
                          selectedMessage?.id === msg.id
                            ? "border-[#CDAF63] bg-yellow-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{msg.name}</h3>
                            <p className="text-sm text-gray-600">{msg.email}</p>
                            <p className="text-sm text-gray-700 mt-1 line-clamp-2">{msg.message}</p>
                          </div>
                          <span className={`ml-2 px-2 py-1 rounded text-xs font-semibold whitespace-nowrap ${getStatusColor(msg.status)}`}>
                            {getStatusText(msg.status)}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          {new Date(msg.createdAt).toLocaleDateString('fr-FR', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Détails du message sélectionné */}
          <div>
            {selectedMessage ? (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Détails du message</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Nom</label>
                    <p className="text-gray-900">{selectedMessage.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Email</label>
                    <p className="text-gray-900">{selectedMessage.email}</p>
                  </div>
                  {selectedMessage.phone && (
                    <div>
                      <label className="text-sm font-semibold text-gray-700">Téléphone</label>
                      <p className="text-gray-900">{selectedMessage.phone}</p>
                    </div>
                  )}
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Statut</label>
                    <p className={`inline-block mt-1 px-3 py-1 rounded text-sm font-semibold ${getStatusColor(selectedMessage.status)}`}>
                      {getStatusText(selectedMessage.status)}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Date</label>
                    <p className="text-gray-900">
                      {new Date(selectedMessage.createdAt).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Message</label>
                    <p className="text-gray-900 mt-2 p-3 bg-gray-50 rounded whitespace-pre-wrap">{selectedMessage.message}</p>
                  </div>
                  <div className="space-y-2 pt-4">
                    {selectedMessage.status !== "read" && (
                      <Button
                        onClick={() => markAsRead(selectedMessage.id)}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        Marquer comme lu
                      </Button>
                    )}
                    {selectedMessage.status !== "replied" && (
                      <Button
                        onClick={() => markAsReplied(selectedMessage.id)}
                        className="w-full bg-green-600 hover:bg-green-700"
                      >
                        Marquer comme répondu
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-600">Sélectionnez un message pour voir les détails</p>
                  </div>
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
