'use client';

import Link from 'next/link';
import { ArrowRight, Star, Flame, Phone, History } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

export default function Home() {
  const [introRef, introInView] = useInView();
  const [testimonialRef, testimonialInView] = useInView();
  const [ctaRef, ctaInView] = useInView();

  return (
    <div className="flex flex-col w-full bg-background overflow-hidden">

      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/351be8e6-9da9-4664-b5e7-2e59b201d194/Bild-1-1772641699343.jpeg?width=8000&height=8000&resize=contain')",
            animation: 'heroZoom 20s ease-in-out infinite alternate',
          }}
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#1a0f0a]/50 via-[#1a0f0a]/30 to-background" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-6">
          <div
            className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-md border border-accent/30 text-accent px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-2"
            style={{ animation: 'fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both' }}
          >
            <Flame className="w-4 h-4 fill-accent" /> Café | Brasserie
          </div>

          <div
            className="relative w-40 h-40 mx-auto mb-6"
            style={{ animation: 'fadeUp 1s cubic-bezier(0.22,1,0.36,1) 0.15s both' }}
          >
            <div className="absolute inset-0 bg-accent/15 blur-2xl rounded-full" />
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl">
              <Image src="/logo.jpg" alt="Am Heim Logo" fill className="object-cover" />
            </div>
          </div>

          <h1
            className="text-5xl md:text-8xl font-black text-white mb-4 tracking-tight leading-tight uppercase"
            style={{ animation: 'fadeUp 1s cubic-bezier(0.22,1,0.36,1) 0.3s both' }}
          >
            Am <span className="text-accent">Heim</span>
          </h1>

          <p
            className="text-lg md:text-2xl text-white/90 mb-10 font-medium italic max-w-2xl mx-auto leading-relaxed"
            style={{ animation: 'fadeUp 1s cubic-bezier(0.22,1,0.36,1) 0.45s both' }}
          >
            Votre brasserie conviviale au cœur de Rumelange. Là où le passé minier rencontre la chaleur de la Terre Rouge.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-5 justify-center"
            style={{ animation: 'fadeUp 1s cubic-bezier(0.22,1,0.36,1) 0.6s both' }}
          >
            <Link
              href="/menu"
              className="group bg-primary text-primary-foreground px-10 py-5 rounded-full text-lg font-bold uppercase tracking-widest hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-xl active:scale-95 flex items-center gap-3 justify-center"
            >
              Notre Carte <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full text-lg font-bold uppercase tracking-widest hover:bg-white/20 transition-all duration-300 shadow-xl flex items-center gap-3 justify-center"
            >
              Nous Visiter
            </Link>
          </div>
        </div>
      </section>

      {/* Info Quick Bar */}
      <section className="bg-[#1a0f0a] py-8 text-white/80 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <Phone className="w-5 h-5 text-accent" />
            <p className="font-bold text-lg underline underline-offset-4">+352 27 91 36 16</p>
          </div>
          <div className="flex items-center justify-center gap-4">
            <History className="w-5 h-5 text-accent" />
            <p className="font-bold text-sm tracking-wide uppercase italic">Restons en contact avec l&apos;application Bimscard!</p>
          </div>
          <div className="flex items-center justify-center md:justify-end gap-4">
            <Star className="w-5 h-5 text-accent" />
            <p className="font-bold text-sm">Lun-Jeu/Dim: 09:00-01:00 | Ven-Sam: 09:00-03:00</p>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 relative" ref={introRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div
              className="space-y-8"
              style={{
                transition: 'opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)',
                opacity: introInView ? 1 : 0,
                transform: introInView ? 'translateY(0)' : 'translateY(40px)',
              }}
            >
              <div className="space-y-4">
                <h2 className="text-accent text-sm font-black uppercase tracking-[0.3em]">Bienvenue</h2>
                <h3 className="text-4xl md:text-5xl font-black text-primary leading-tight uppercase tracking-tight">
                  Un refuge pour <br />l&apos;âme du Sud.
                </h3>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed italic font-medium">
                À Rumelange, <span className="text-primary font-bold">&quot;Am Heim&quot;</span> incarne la chaleur du foyer. Un lieu authentique où l&apos;on se retrouve entre amis ou en famille dans une ambiance de brasserie traditionnelle.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-accent/5 rounded-2xl border border-accent/10">
                  <h4 className="font-bold text-lg mb-2 text-primary">Horaires de la semaine</h4>
                  <p className="text-sm italic font-medium">Lun-Jeu: 09:00 - 01:00</p>
                  <p className="text-sm italic font-medium">Ven-Sam: 09:00 - 03:00</p>
                  <p className="text-sm italic font-medium">Dimanche: 09:00 - 01:00</p>
                </div>
                <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                  <h4 className="font-bold text-lg mb-2 text-accent">Ambiance</h4>
                  <p className="text-sm italic font-medium">Authentique, conviviale et chaleureuse. Au cœur de la Terre Rouge.</p>
                </div>
              </div>

              <div className="pt-4">
                <Link href="/a-propos" className="inline-flex items-center gap-2 text-lg font-bold text-primary hover:text-accent transition-colors duration-300 group">
                  Lire notre histoire <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>

            <div
              className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white aspect-square"
              style={{
                transition: 'opacity 0.9s cubic-bezier(0.22,1,0.36,1) 0.2s, transform 0.9s cubic-bezier(0.22,1,0.36,1) 0.2s',
                opacity: introInView ? 1 : 0,
                transform: introInView ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)',
              }}
            >
              <Image src="/brasserie.jpg" alt="Ambiance Brasserie Am Heim" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Teaser */}
      <section className="py-20 bg-background relative border-t border-border/50" ref={testimonialRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="max-w-2xl mx-auto space-y-6"
            style={{
              transition: 'opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)',
              opacity: testimonialInView ? 1 : 0,
              transform: testimonialInView ? 'translateY(0)' : 'translateY(40px)',
            }}
          >
            <h2 className="text-accent text-sm font-black uppercase tracking-[0.3em]">Le Livre d&apos;or</h2>
            <h3 className="text-3xl md:text-4xl font-black text-primary uppercase tracking-tight leading-tight">Ce que nos clients disent de nous</h3>
            <p className="text-lg text-muted-foreground italic font-medium leading-relaxed">
              &quot;Une atmosphère amicale et une excellente sélection de boissons. On se sent comme à la maison ici.&quot;
            </p>
            <div className="pt-6">
              <Link href="/livre-dor" className="inline-flex items-center gap-2 text-lg font-bold text-primary hover:text-accent transition-colors duration-300 group">
                Découvrir tous les avis <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden bg-primary" ref={ctaRef}>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent" />

        <div
          className="relative z-10 max-w-3xl mx-auto px-4 text-center space-y-10"
          style={{
            transition: 'opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1)',
            opacity: ctaInView ? 1 : 0,
            transform: ctaInView ? 'translateY(0)' : 'translateY(50px)',
          }}
        >
          <div className="space-y-3">
            <h2 className="text-accent text-base font-black uppercase tracking-[0.4em]">On vous attend</h2>
            <h3 className="text-4xl md:text-6xl font-black text-primary-foreground uppercase tracking-tight leading-none italic">
              Prenez place à la table de l&apos;histoire.
            </h3>
          </div>
          <p className="text-lg md:text-xl text-primary-foreground/80 italic font-bold leading-relaxed max-w-xl mx-auto">
            Venez vivre un moment d&apos;authenticité brute et de convivialité sincère au cœur du sud.
          </p>
          <div className="pt-6">
            <Link
              href="/contact"
              className="inline-block bg-accent text-accent-foreground px-12 py-6 rounded-full text-xl font-black uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-300 shadow-2xl transform hover:scale-105 active:scale-95"
            >
              Venez nous voir !
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
