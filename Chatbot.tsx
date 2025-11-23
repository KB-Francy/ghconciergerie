import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const knowledgeBase = {
  commissions: {
    keywords: ["commission", "tarif", "prix", "coût", "frais", "pourcentage"],
    response: "Nos commissions sont calculées sur le montant brut de chaque réservation : Standard 20%, Premium 22%, Luxe 24%. Aucun frais fixe, vous ne payez que lorsque vous générez des revenus. Voulez-vous en savoir plus sur une formule spécifique ?"
  },
  inscription: {
    keywords: ["inscription", "s'inscrire", "comment commencer", "démarrer", "rejoindre"],
    response: "L'inscription est simple et gratuite ! Remplissez notre formulaire de contact en précisant votre type de bien et la formule souhaitée. Notre équipe vous contactera dans les 24h pour finaliser votre dossier. Avez-vous des questions sur le processus ?"
  },
  services: {
    keywords: ["service", "inclus", "quoi", "qu'est-ce", "formule standard", "formule premium", "formule luxe"],
    response: "Goo-Home propose 3 formules : Standard (gestion complète), Premium (+ accueil bilingue et transferts Goo-VTC), Luxe (+ intendance complète et assistance dédiée). Quelle formule vous intéresse ?"
  },
  paiement: {
    keywords: ["paiement", "revenu", "quand", "versement", "argent", "gain"],
    response: "Les revenus sont versés automatiquement chaque mois, généralement entre le 5 et le 10 du mois suivant. Vous avez accès à un tableau de bord pour consulter vos revenus en temps réel. Des questions sur le calcul ?"
  },
  contact: {
    keywords: ["contact", "appeler", "téléphone", "email", "adresse"],
    response: "Vous pouvez nous contacter : 📞 +33 7 56 87 62 79 | ✉️ ghconciergerie01@gmail.com | 📍 2 rue du Pré des Aulnes, 77340 Pontault-Combault. Nous sommes disponibles 7j/7 !"
  },
  zone: {
    keywords: ["zone", "région", "localisation", "où", "intervient", "couvre"],
    response: "Nous intervenons principalement en Seine-et-Marne : Pontault-Combault, Émerainville, Torcy, Champs-sur-Marne, Roissy-en-Brie, Val d'Europe et communes limitrophes. Votre bien est-il dans cette zone ?"
  },
  options: {
    keywords: ["option", "supplémentaire", "blanchisserie", "transfert", "goo-vtc", "photographie"],
    response: "Nous proposons des options : Blanchisserie premium (35€/séjour), Maintenance technique (25-50€), Transfert Goo-VTC (45€/trajet), Photographie HD (120€). Ces services sont optionnels et facturés à la carte."
  },
  resilier: {
    keywords: ["résilier", "arrêter", "quitter", "résiliation", "partir"],
    response: "Vous pouvez résilier sans engagement à tout moment avec un préavis de 30 jours. Vous conservez tous vos revenus accumulés et nous vous transférons toutes vos données. Besoin de plus d'infos ?"
  },
  faq: {
    keywords: ["question", "faq", "aide", "support"],
    response: "Consultez notre page FAQ complète avec 20 questions/réponses détaillées : /faq. Vous y trouverez les réponses aux questions les plus fréquentes. Sinon, je suis là pour vous aider !"
  }
};

function findBestResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  for (const [, category] of Object.entries(knowledgeBase)) {
    for (const keyword of category.keywords) {
      if (lowerMessage.includes(keyword)) {
        return category.response;
      }
    }
  }
  
  return "Je ne suis pas sûr de bien comprendre votre question. Pouvez-vous préciser ? Ou consultez notre FAQ (/faq) ou contactez-nous directement : 📞 +33 7 56 87 62 79";
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Bonjour ! 👋 Je suis l'assistant Goo-Home. Comment puis-je vous aider ?",
      sender: "bot",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = findBestResponse(inputValue);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-lg shadow-2xl flex flex-col h-96 md:h-[500px] border border-border animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1e3a5f] to-[#1e3a5f]/80 text-white p-4 rounded-t-lg flex justify-between items-center">
            <div>
              <h3 className="font-bold">Goo-Home Assistant</h3>
              <p className="text-xs text-white/80">Réponses instantanées 24/7</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1 rounded transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.sender === "user"
                      ? "bg-[#CDAF63] text-[#1e3a5f] rounded-br-none"
                      : "bg-white text-foreground border border-border rounded-bl-none"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className="text-xs mt-1 opacity-60">
                    {message.timestamp.toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white text-foreground border border-border rounded-lg rounded-bl-none px-4 py-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-[#CDAF63] rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-[#CDAF63] rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                    <div className="w-2 h-2 bg-[#CDAF63] rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-4 bg-white rounded-b-lg">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Posez votre question..."
                className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#CDAF63] text-sm"
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="bg-[#CDAF63] hover:bg-[#b89a50] text-[#1e3a5f] p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#CDAF63] hover:bg-[#b89a50] text-[#1e3a5f] rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center w-14 h-14"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}
