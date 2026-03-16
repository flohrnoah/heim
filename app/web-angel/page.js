'use client';

import Image from 'next/image';

const partners = [
  {
    name: "ENTREPRISE MAROLDT",
    description: "Depuis 4 générations, l'entreprise Maroldt symbolise la qualité tant par les matériaux que par le sérieux des prestations réalisées. Carrelage, salle de bains de A à Z, parachèvement, gros oeuvre et alentours. Nous serons heureux de vous apporter notre compétence.",
    logo: "/logo-maroldt.jpg",
    logoFallback: "M",
    link: "https://maroldt.lu",
  },
  {
    name: "LOMBARDI SPORTS",
    description: "Lombardi-Sports c'est plus de 100 années d'expérience au service du sport et des sportifs... Choisir Lombardi-sports c'est s'assurer la compétence de vrais professionnels du sport... Lombardi-sports vous propose un immense choix parmi des centaines de marques... Si vous en avez besoin, nous saurons vous le procurer.",
    logo: "/logo-lombardi.jpg",
    logoFallback: "LS",
    link: "https://lombardisports.lu",
  },
  {
    name: "Streff",
    description: "Déménager - Entreposer - Archiver - Destruction de données.",
    bullets: [
      "Quels que soient la destination et le contenu de votre déménagement, nous couvrons l'intégralité des prestations, vous ne recevrez pas d'offres généralisées, mais un ensemble de services sur mesure, personnalisés et adaptés à votre cas.",
      "Entreposer de manière sûre et confortable des objets ménagers, archiver des articles de tout genres, vous pouvez nous confier vos biens en toute sécurité. Nous vous proposons différents modes d'entreposage et d'archivage.",
    ],
    logo: "/logo-streff.jpg",
    logoFallback: "S",
    link: "https://www.streff.lu/de",
  },
  {
    name: "MARKEASY COMMUNICATION",
    description: "Créée en 2000, Markeasy Communication est une agence de communication spécialisée dans la réalisation de site internet, d'imprimés publicitaires : Flyers, Carte de visites, Dépliants, Brochures, Calendriers, etc... Nos collaborateurs confirmés seront à votre écoute afin de définir la stratégie adaptée à vos envies et à votre budget.",
    logo: "/logo-markeasy.jpg",
    logoFallback: "MC",
    link: "https://markeasy.lu/home.html",
  },
];

export default function WebAngelPage() {
  return (
    <div className="py-32 bg-background min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <span className="text-accent font-black uppercase tracking-[0.4em] text-sm">Partenaires</span>
          <h1 className="text-6xl md:text-8xl font-black text-primary uppercase tracking-tighter leading-none">Web Angel</h1>
          <p className="text-lg text-muted-foreground font-medium max-w-2xl mx-auto">
            Découvrez nos partenaires de confiance qui partagent nos valeurs de qualité et de proximité.
          </p>
        </div>

        {/* Partners */}
        <div className="space-y-6">
          {partners.map((partner, i) => (
            <a
              key={i}
              href={partner.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col sm:flex-row items-start gap-8 bg-white border border-border/50 rounded-3xl p-10 md:p-12 shadow-sm hover:shadow-xl hover:border-accent/30 transition-all duration-300 group block"
            >
              {/* Logo */}
              <div className="shrink-0 w-32 h-20 flex items-center justify-center bg-gray-50 rounded-2xl border border-border/30 group-hover:border-accent/20 transition-colors overflow-hidden p-3">
                <img
                  src={partner.logo}
                  alt={partner.name + " logo"}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div
                  className="hidden w-full h-full items-center justify-center text-primary font-black text-2xl uppercase"
                >
                  {partner.logoFallback}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-xl md:text-2xl font-black text-primary uppercase tracking-tight">
                    {partner.name}
                  </h2>
                  <span className="text-xs font-bold text-accent uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    Visiter →
                  </span>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed font-medium">
                  {partner.description}
                </p>
                {partner.bullets && (
                  <ul className="space-y-2 mt-1">
                    {partner.bullets.map((bullet, j) => (
                      <li key={j} className="flex items-start gap-3 text-base text-muted-foreground leading-relaxed font-medium">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </a>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground font-medium tracking-wide uppercase">
            Vous souhaitez devenir partenaire ?{' '}
            <a href="/contact" className="text-accent font-black hover:underline underline-offset-4 transition-colors">
              Contactez-nous
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}
