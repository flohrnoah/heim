import Image from 'next/image';
import { History, Heart, Coffee, Utensils, MapPin } from 'lucide-react';

export default function AboutPage() {
  const galleryImages = [
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/351be8e6-9da9-4664-b5e7-2e59b201d194/clients_photos56692006cae74-1772643126978.jpg?width=800&height=800&resize=contain", alt: "Façade Am Heim" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/351be8e6-9da9-4664-b5e7-2e59b201d194/clients_photos5669355e0bb6b-1772643135267.jpg?width=800&height=800&resize=contain", alt: "Salle avec tableau ardoise" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/351be8e6-9da9-4664-b5e7-2e59b201d194/clients_photos566935c94103d-1772643143181.jpg?width=800&height=800&resize=contain", alt: "Salle intérieure" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/351be8e6-9da9-4664-b5e7-2e59b201d194/clients_photos5f31ee37d3a4f-1772726731437.jpg?width=800&height=800&resize=contain", alt: "Plateau charcuterie fromage" },
    { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/351be8e6-9da9-4664-b5e7-2e59b201d194/clients_photos5f30bef6091f9-1772726740457.jpg?width=800&height=800&resize=contain", alt: "Victoria Belgian Blond" },
  ];

  return (
    <div className="bg-background min-h-screen">
      
        {/* Header style "Original" avec fond bois texture sombre */}
        <div className="w-full h-80 bg-[#1a0f0a] flex flex-col items-center justify-center relative border-b-8 border-[#3d261b] overflow-hidden">
          {/* Overlay texture bois sombre */}
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/30"></div>
          
          {/* Logo dans son cadre blanc classique - Plus grand pour l'effet "Original" */}
          <div className="relative z-10 bg-white p-6 shadow-[0_25px_60px_rgba(0,0,0,0.6)] border-4 border-[#e5e5e5]">
            <div className="w-44 h-44 relative">
               <Image src="/logo.jpg" alt="Logo Am Heim" fill className="object-cover" priority />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          
          {/* Titre style élégant - Plus simple */}
          <div className="text-center mb-16 space-y-2">
            <h1 className="text-3xl md:text-5xl font-black text-primary uppercase tracking-tighter italic">
               Présentation
            </h1>
            <div className="w-20 h-1 bg-accent mx-auto"></div>
          </div>

          {/* Section Histoire / Contenu principal - Plus compact */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
            <div className="space-y-8">
              <div className="space-y-2">
                <h2 className="text-2xl md:text-4xl font-black text-primary leading-tight uppercase tracking-tight italic">
                   Bienvenue chez Am Heim
                </h2>
              </div>
              
              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground font-medium italic">
                <p>
                  Situé au <span className="text-primary font-bold">23, Grand Rue à Rumelange</span>, notre établissement est une véritable institution locale au cœur de la Terre Rouge.
                </p>
                <p>
                  Nous perpétuons la tradition des brasseries conviviales où tout le monde se sent chez soi. Que vous veniez pour un café matinal, un repas sur le pouce ou un verre entre amis le soir, nous vous accueillons dans un cadre rustique et chaleureux.
                </p>
                <p>
                  Notre bar-brasserie rend hommage au patrimoine minier de notre belle région tout en offrant le confort d&apos;un lieu de rencontre moderne.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-3 pt-2">
                 <div className="flex items-center gap-2 bg-[#1a0f0a]/5 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest border border-border/50">
                    Café
                 </div>
                 <div className="flex items-center gap-2 bg-[#1a0f0a]/5 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest border border-border/50">
                    Brasserie
                 </div>
                 <div className="flex items-center gap-2 bg-[#1a0f0a]/5 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest border border-border/50">
                    Rumelange
                 </div>
              </div>
            </div>
            
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-xl border-8 border-white">
             <Image 
                   src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/351be8e6-9da9-4664-b5e7-2e59b201d194/clients_photos566935c94103d-1772643143181.jpg?width=800&height=800&resize=contain" 
                   alt="Ambiance Am Heim" 
                  fill 
                  className="object-cover"
               />
            </div>
          </div>
  
          {/* Petite collection de photos - Style Original */}
          <div className="space-y-10">
            <div className="text-center border-b-2 border-accent/20 pb-8 max-w-xl mx-auto">
              <h3 className="text-2xl font-black text-primary uppercase tracking-tighter">Photos de l&apos;établissement</h3>
            </div>
            
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 p-8 bg-[#fdfaf6] border-2 border-border/20 shadow-inner rounded-3xl">
                {galleryImages.map((img, index) => (
                <div 
                  key={index} 
                  className={`group relative aspect-square bg-white p-2 shadow-lg border border-border/10 transition-all hover:scale-110 hover:z-20 hover:shadow-2xl hover:rotate-0 ${
                    index % 2 === 0 ? 'rotate-2' : '-rotate-2'
                  }`}
                >
                  <div className="relative w-full h-full overflow-hidden rounded-sm">
                     <Image 
                        src={img.src} 
                        alt={img.alt} 
                        fill 
                        className="object-cover transition-all duration-700 group-hover:scale-110"
                     />
                  </div>
                </div>
              ))}
            </div>
          </div>

        {/* Engagement final */}
        <div className="bg-primary text-primary-foreground p-12 sm:p-20 rounded-[4rem] text-center shadow-2xl relative overflow-hidden group">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/20 rounded-full blur-3xl group-hover:bg-accent/30 transition-colors duration-1000"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-colors duration-1000"></div>
          
          <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
            <Heart className="w-16 h-16 mx-auto text-accent animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tight leading-tight uppercase">
               Au plaisir de vous <br />recevoir &quot;Am Heim&quot;.
            </h2>
            <p className="text-xl opacity-90 font-medium leading-relaxed italic">
              Venez vivre un moment de détente au 23, Grand Rue à Rumelange. Nous vous attendons avec impatience.
            </p>
            <div className="pt-6">
              <div className="inline-block border-2 border-accent text-accent px-10 py-4 rounded-full text-sm font-black uppercase tracking-widest hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                 À très bientôt
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
