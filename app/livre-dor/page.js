import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    name: "Marco B.",
    date: "12 Février 2026",
    text: "Un lieu authentique qui rappelle l'époque des mines. On s'y sent tout de suite à l'aise. La bière locale est excellente !",
    rating: 5
  },
  {
    name: "Elsa S.",
    date: "28 Janvier 2026",
    text: "Superbe ambiance le samedi soir. Les snacks sont de qualité et le service est toujours souriant. Un incontournable du sud !",
    rating: 5
  },
  {
    name: "Paul M.",
    date: "15 Janvier 2026",
    text: "Déco magnifique qui rend hommage aux mineurs. Très bon choix de cafés et atmosphère calme en après-midi.",
    rating: 4
  },
  {
    name: "Sophie R.",
    date: "5 Janvier 2026",
    text: "Le meilleur bar de Rumelange ! Chaleureux, simple et convivial. On y revient toujours avec plaisir.",
    rating: 5
  },
  {
    name: "Henri L.",
    date: "22 Décembre 2025",
    text: "Une vraie âme dans ce bar. Le lien avec la culture de la Minette est bien présent sans être trop pesant. Parfait pour une soirée entre amis.",
    rating: 5
  }
];

export default function GuestbookPage() {
  return (
    <div className="py-32 bg-background min-h-screen relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-accent/5 -z-10 rounded-l-[10rem] blur-3xl"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24 space-y-4">
          <span className="text-accent font-black uppercase tracking-[0.4em] text-sm">Témoignages</span>
          <h1 className="text-6xl md:text-8xl font-black text-primary uppercase tracking-tighter leading-none">Livre d&apos;or</h1>
          <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
            Vos mots sont l&apos;âme de notre établissement. Merci de partager votre passion pour Am Heim.
          </p>
        </div>

        {/* Note Moyenne */}
        <div className="bg-[#1a0f0a] text-[#f8f5f0] p-12 rounded-3xl shadow-2xl mb-24 flex flex-col md:flex-row items-center justify-between gap-12 border border-accent/20 relative overflow-hidden group">
          <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter text-accent">Satisfaction Client</h2>
            <div className="flex items-center justify-center md:justify-start gap-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-8 h-8 fill-accent text-accent" />
              ))}
              <span className="ml-4 text-4xl font-black tracking-tighter">4.9 / 5</span>
            </div>
          </div>
          <a
            href="https://www.google.com/search?q=Cafe+Am+Heim+Rumelange+avis"
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 bg-accent text-[#1a0f0a] px-10 py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl active:scale-95 text-lg"
          >
            Donner mon avis
          </a>
        </div>

        {/* Liste des Avis */}
        <div className="space-y-8">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="relative bg-white p-10 md:p-12 rounded-3xl shadow-sm border border-border/50 group hover:shadow-xl transition-all duration-500"
            >
              <Quote className="absolute -top-4 -left-4 w-16 h-16 text-accent opacity-10 group-hover:opacity-20 transition-opacity" />

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-black text-xl uppercase">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-black text-xl text-primary uppercase tracking-tight">{review.name}</h3>
                    <p className="text-xs text-muted-foreground font-bold tracking-[0.2em] uppercase">{review.date}</p>
                  </div>
                </div>
                <div className="flex gap-1 bg-accent/10 px-4 py-2 rounded-full">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-5 h-5 ${idx < review.rating ? 'fill-accent text-accent' : 'text-accent/20'}`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-lg leading-relaxed font-medium text-foreground/80 relative z-10">
                &quot;{review.text}&quot;
              </p>

              <div className="mt-8 pt-6 border-t border-border/50 flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-accent/60">Membre de la Famille Am Heim</span>
                <div className="w-8 h-8 bg-accent/5 rounded-full flex items-center justify-center">
                  <Star size={14} className="text-accent fill-accent" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA bas de page */}
        <div className="mt-32 p-16 md:p-20 bg-[#1a0f0a] text-[#f8f5f0] rounded-3xl text-center border border-accent/20 relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/351be8e6-9da9-4664-b5e7-2e59b201d194/clients_photos5f30bd8a4fe80-1772727393403.jpg?width=8000&height=8000&resize=contain')] bg-cover bg-center opacity-20 group-hover:scale-105 transition-transform duration-1000"></div>
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Faites partie de l&apos;histoire.</h2>
            <p className="text-xl opacity-70 font-medium max-w-2xl mx-auto leading-relaxed">
              Chaque témoignage renforce ce lieu unique à Rumelange. Votre avis compte plus que vous ne l&apos;imaginez.
            </p>
            <div className="pt-4">
              <a
                href="https://www.google.com/search?q=Cafe+Am+Heim+Rumelange+avis"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-accent text-[#1a0f0a] px-12 py-6 rounded-full font-black uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-2xl active:scale-95 text-xl"
              >
                Laisser un avis sur Google
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
