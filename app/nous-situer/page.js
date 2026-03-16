import { MapPin, Navigation, Car, Bus, Clock } from 'lucide-react';

export default function LocationPage() {
  return (
    <div className="py-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <MapPin className="w-12 h-12 text-accent mx-auto mb-6 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-black text-primary mb-4 uppercase tracking-tighter">Nous Situer</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto italic font-medium leading-relaxed">
              Situé à Rumelange, au cœur de la Terre Rouge, Am Heim vous accueille dans un cadre chaleureux, imprégné de l&apos;histoire minière du sud du Luxembourg.
            </p>
          </div>
  
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Map Placeholder */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-accent/20 rounded-[3rem] blur-xl group-hover:bg-accent/30 transition-all"></div>
              <div className="relative bg-muted h-[600px] w-full rounded-[2.5rem] border-4 border-white shadow-2xl overflow-hidden flex flex-col items-center justify-center text-center p-12">
                <div className="w-24 h-24 bg-primary rounded-full mb-8 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <MapPin className="text-white w-10 h-10" />
                </div>
                <h2 className="text-3xl font-black text-primary mb-4 uppercase tracking-tighter italic">Venez nous voir !</h2>
                <div className="bg-white/50 backdrop-blur-md p-10 rounded-3xl border border-white/40 shadow-sm max-w-sm mx-auto space-y-4">
                   <p className="font-black text-accent uppercase tracking-[0.3em] text-sm mb-4">Notre Adresse Exacte</p>
                   <p className="text-2xl font-black text-primary leading-tight">23, Grand Rue<br />L-3730 - RUMELANGE<br />Luxembourg</p>
                </div>
                <div className="mt-12 text-sm text-muted-foreground font-bold uppercase tracking-widest opacity-60">
                   (Intégration Google Maps ici)
                </div>
              </div>
            </div>
  
            {/* Detailed Directions */}
            <div className="space-y-12">
              <div>
                <h3 className="text-3xl font-black text-primary mb-12 uppercase tracking-tighter border-l-8 border-accent pl-8 italic">Accès & Mobilité</h3>
                <div className="space-y-10">
                  <div className="flex gap-8 items-start group">
                     <div className="p-5 bg-primary rounded-2xl shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform">
                        <Bus className="w-8 h-8 text-white" />
                     </div>
                     <div>
                        <h4 className="font-black text-xl uppercase tracking-tight mb-2 italic">En Transport Public</h4>
                        <p className="text-muted-foreground leading-relaxed italic font-medium">Lignes de bus directes depuis Luxembourg-Gare (Lignes 601, 608) ou par train (Gare de Rumelange à 5 minutes à pied).</p>
                     </div>
                  </div>
                  <div className="flex gap-8 items-start group">
                     <div className="p-5 bg-accent rounded-2xl shadow-lg shadow-accent/20 group-hover:-rotate-6 transition-transform">
                        <Car className="w-8 h-8 text-white" />
                     </div>
                     <div>
                        <h4 className="font-black text-xl uppercase tracking-tight mb-2 italic">En Voiture</h4>
                        <p className="text-muted-foreground leading-relaxed italic font-medium">Situé sur la Grand Rue de Rumelange. Parkings publics disponibles à proximité immédiate dans le centre-ville.</p>
                     </div>
                  </div>
                  <div className="flex gap-8 items-start group">
                     <div className="p-5 bg-primary rounded-2xl shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform">
                        <Navigation className="w-8 h-8 text-white" />
                     </div>
                     <div>
                        <h4 className="font-black text-xl uppercase tracking-tight mb-2 italic">À Proximité</h4>
                        <p className="text-muted-foreground leading-relaxed italic font-medium">À quelques minutes du Musée National des Mines de Fer. Une étape idéale après votre visite culturelle.</p>
                     </div>
                  </div>
                </div>
              </div>
  
              <div className="bg-[#1a0f0a] text-[#f8f5f0] p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group border-4 border-accent/20">
                 <div className="absolute top-0 right-0 w-48 h-48 bg-accent opacity-10 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-1000"></div>
                 <div className="relative z-10 space-y-8">
                    <h3 className="text-4xl font-black mb-8 uppercase tracking-tighter flex items-center gap-4 italic">
                       <Clock className="w-10 h-10 text-accent animate-pulse" /> Horaires
                    </h3>
                      <div className="space-y-5 font-bold text-xl italic opacity-90">
                         <div className="flex justify-between border-b border-white/10 pb-4">
                            <span>Lundi - Jeudi</span>
                            <span className="text-accent">09:00 - 01:00</span>
                         </div>
                         <div className="flex justify-between border-b border-white/10 pb-4">
                            <span>Vendredi - Samedi</span>
                            <span className="text-accent">09:00 - 03:00</span>
                         </div>
                         <div className="flex justify-between border-b border-white/10 pb-4">
                            <span>Dimanche</span>
                            <span className="text-accent">09:00 - 01:00</span>
                         </div>
                      </div>
                    <div className="pt-10">
                       <a href="https://www.google.com/maps/dir/?api=1&destination=23+Grand+Rue+L-3730+Rumelange" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-accent text-[#1a0f0a] px-10 py-6 rounded-full font-black uppercase tracking-[0.2em] hover:bg-white hover:text-primary transition-all shadow-[0_20px_40px_rgba(0,0,0,0.4)] transform hover:scale-110 active:scale-95 text-center justify-center">
                          <Navigation className="w-6 h-6" /> Itinéraire GPS
                       </a>
                    </div>
                 </div>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}
