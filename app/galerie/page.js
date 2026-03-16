import Image from 'next/image';

const galleryItems = [
  { src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2074&auto=format&fit=crop", title: "Ambiance de salle" },
  { src: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=2165&auto=format&fit=crop", title: "Bar éclairé" },
  { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=2069&auto=format&fit=crop", title: "Sélection de bières" },
  { src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2157&auto=format&fit=crop", title: "Nos cocktails" },
  { src: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=2070&auto=format&fit=crop", title: "Détails historiques" },
  { src: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=1974&auto=format&fit=crop", title: "Espace convivial" }
];

export default function GalleryPage() {
  return (
    <div className="py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/3 h-full bg-accent/5 -z-10 rounded-r-[10rem] blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24 space-y-4">
            <span className="text-accent font-black uppercase tracking-[0.4em] text-sm">L&apos;Ambiance en Image</span>
            <h1 className="text-6xl md:text-8xl font-black text-primary uppercase tracking-tighter leading-none italic">Galerie</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto italic font-medium">
              Découvrez l&apos;âme de notre établissement à Rumelange à travers l&apos;œil du photographe.
            </p>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {galleryItems.map((item, i) => (
            <div key={i} className={`group relative overflow-hidden rounded-[2.5rem] shadow-xl border-4 border-white transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl h-[450px] ${i % 3 === 1 ? 'lg:translate-y-12' : ''}`}>
              <Image 
                src={item.src} 
                alt={item.title} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <span className="text-accent font-black uppercase tracking-widest text-xs mb-2">Am Heim Bar</span>
                <h3 className="text-white font-black text-3xl uppercase tracking-tighter italic leading-none">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 text-center bg-[#1a0f0a] text-[#f8f5f0] p-20 rounded-[4rem] relative overflow-hidden">
          <div className="absolute inset-0 bg-accent/5 animate-pulse"></div>
          <p className="text-2xl italic font-medium mb-10 opacity-70 relative z-10">Partagez vos propres moments avec nous sur les réseaux !</p>
          <a 
            href="https://www.instagram.com/cafeamheim" 
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-4 bg-accent text-[#1a0f0a] px-12 py-6 rounded-full font-black uppercase tracking-[0.2em] hover:scale-110 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.4)] active:scale-95 italic text-xl"
          >
            Suivez @cafeamheim
          </a>
        </div>
      </div>
    </div>
  );
}
