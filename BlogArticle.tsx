import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowLeft, Share2 } from "lucide-react";
import { useParams, Link } from "wouter";
import { Streamdown } from 'streamdown';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  readTime: number;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "gestion-locative-pontault",
    title: "Les Avantages de la Gestion Locative à Pontault-Combault",
    excerpt: "Découvrez pourquoi confier la gestion de votre location meublée à un professionnel peut transformer vos revenus locatifs et vous offrir la tranquillité d'esprit.",
    content: `# Les Avantages de la Gestion Locative à Pontault-Combault

Pontault-Combault, commune dynamique de Seine-et-Marne, est devenue une destination prisée pour les locations meublées. Que vous soyez propriétaire d'un appartement ou d'une maison, confier sa gestion à un professionnel peut faire toute la différence. Découvrez les avantages majeurs d'une gestion locative professionnelle.

## 1. Maximiser Vos Revenus Locatifs

L'une des principales raisons de faire appel à une conciergerie est l'optimisation de vos revenus. Les professionnels utilisent des stratégies éprouvées pour :

- **Tarification dynamique** : Adapter les prix selon la demande, la saison et les événements locaux
- **Taux d'occupation élevé** : Grâce à une gestion optimale des annonces et des réservations
- **Réduction des périodes vacantes** : Minimiser les jours sans revenus entre les séjours

Avec une gestion professionnelle, vous pouvez espérer augmenter votre taux d'occupation de 20 à 30%, ce qui se traduit directement par une augmentation significative de vos revenus annuels.

## 2. Gagner du Temps et de la Sérénité

Gérer une location meublée demande beaucoup de temps :

- Répondre aux messages des voyageurs 24/7
- Organiser le ménage et la blanchisserie
- Gérer les réparations et la maintenance
- Traiter les réclamations et les problèmes
- Gérer la comptabilité et les déclarations fiscales

En confiant cette gestion à un professionnel, vous récupérez votre temps libre et votre tranquillité d'esprit. Plus besoin de vous inquiéter des appels à 2h du matin ou des urgences.

## 3. Assurer la Qualité et la Propreté

Les voyageurs accordent une grande importance à la propreté et à l'état du logement. Une conciergerie professionnelle :

- Effectue un ménage professionnel après chaque séjour
- Gère la blanchisserie avec des standards hôteliers
- Effectue des contrôles qualité réguliers
- Procède aux réparations et à la maintenance rapidement

Cette qualité de service se traduit par des avis excellents, des réservations répétées et une meilleure réputation en ligne.

## 4. Respecter les Normes et la Conformité

La gestion locative implique de nombreuses obligations légales et administratives :

- Respect des normes Airbnb et Booking
- Déclaration et paiement des taxes de séjour
- Conformité fiscale et comptable
- Gestion des contrats de location
- Assurance et responsabilité civile

Les professionnels maîtrisent ces aspects et vous protègent contre les risques légaux et fiscaux.

## 5. Bénéficier d'une Expertise Locale

Pontault-Combault a ses spécificités : proximité avec Marne-la-Vallée, accès aux transports, événements locaux, etc. Une conciergerie locale :

- Connaît le marché et les tendances
- Comprend les attentes des voyageurs
- Peut proposer des services adaptés (transferts, excursions)
- Intervient rapidement en cas de problème

## 6. Accéder à des Services Complémentaires

Au-delà de la gestion basique, les concierges professionnels proposent :

- **Accueil bilingue** pour les touristes internationaux
- **Transferts et transports** (aéroport, gare)
- **Blanchisserie premium** avec linge haut de gamme
- **Photographie professionnelle** pour les annonces
- **Intendance complète** (réapprovisionnement, décoration)

Ces services ajoutent de la valeur et permettent de facturer des tarifs plus élevés.

## 7. Augmenter la Valeur de Votre Bien

Un bien bien géré, avec des avis excellents et un historique de revenus stables, gagne en valeur. Si vous envisagez de vendre ou de refinancer, une gestion professionnelle renforce votre position.

## 8. Obtenir un Reporting Transparent

Les meilleures concierges fournissent un reporting mensuel détaillé :

- Nombre de réservations et taux d'occupation
- Revenus bruts et nets
- Détails des dépenses et des réparations
- Avis des voyageurs
- Recommandations d'amélioration

Cette transparence vous permet de suivre la performance de votre investissement.

## Conclusion

Confier la gestion de votre location meublée à un professionnel à Pontault-Combault n'est pas un coût, c'est un investissement. Les avantages en termes de revenus, de temps gagné et de tranquillité d'esprit dépassent largement les commissions versées.

Si vous envisagez de lancer ou d'optimiser une location meublée, contactez Goo-Home Conciergerie pour découvrir comment nous pouvons transformer votre bien en source de revenus stable et rentable.`,
    date: "17 janvier 2025",
    author: "Goo-Home Conciergerie",
    category: "Gestion Locative",
    readTime: 8,
    image: "/services-particuliers.jpg"
  }
];

export default function BlogArticle() {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-[#1e3a5f] mb-4">Article non trouvé</h1>
            <Link href="/blog">
              <Button className="bg-[#1e3a5f] hover:bg-[#2d5080] text-white gap-2">
                <ArrowLeft className="h-4 w-4" />
                Retour au blog
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-to-b from-[#1e3a5f]/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Link href="/blog">
              <Button variant="ghost" className="mb-6 text-[#1e3a5f] hover:text-[#CDAF63] gap-2">
                <ArrowLeft className="h-4 w-4" />
                Retour au blog
              </Button>
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-semibold text-[#CDAF63] bg-[#CDAF63]/10 px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {post.date}
              </span>
              <span className="text-sm text-muted-foreground">
                {post.readTime} min de lecture
              </span>
            </div>
            <h1 className="text-5xl font-bold mb-4 text-[#1e3a5f]">
              {post.title}
            </h1>
            <p className="text-xl text-muted-foreground">
              Par {post.author}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <article className="prose prose-lg max-w-none">
              <Streamdown>
                {post.content}
              </Streamdown>
            </article>

            {/* Share Section */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-[#1e3a5f] mb-2">Partagez cet article</h3>
                  <p className="text-sm text-muted-foreground">
                    Aidez d'autres propriétaires à découvrir les avantages de la gestion locative professionnelle
                  </p>
                </div>
                <Button className="bg-[#1e3a5f] hover:bg-[#2d5080] text-white gap-2">
                  <Share2 className="h-4 w-4" />
                  Partager
                </Button>
              </div>
            </div>

            {/* CTA Section */}
            <Card className="mt-12 bg-[#CDAF63]/10 border-[#CDAF63]">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold text-[#1e3a5f] mb-4">
                  Prêt à transformer votre location meublée ?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Découvrez comment Goo-Home Conciergerie peut optimiser vos revenus locatifs et vous offrir la tranquillité d'esprit.
                </p>
                <Button className="bg-[#1e3a5f] hover:bg-[#2d5080] text-white font-semibold">
                  Demander un devis gratuit
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
