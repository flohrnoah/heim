'use client';

import { Mail, Phone, MapPin, Instagram, Facebook, Clock } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f8f3ec]">

      {/* Hero Banner */}
      <div className="relative bg-[#1a0f0a] py-24 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #c8860a 0, #c8860a 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }}
        />
        <p className="text-[#c8860a] font-bold tracking-[0.3em] uppercase text-sm mb-4">Café · Brasserie · Rumelange</p>
        <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter italic">Contact</h1>
        <p className="mt-6 text-white/60 text-lg max-w-xl mx-auto italic">
          Passez nous voir ou appelez-nous — vous êtes toujours les bienvenus.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: Big Info Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">

            {/* Address */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#e8ddd0] flex flex-col gap-4 group hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-[#1a0f0a] rounded-2xl flex items-center justify-center">
                <MapPin className="w-7 h-7 text-[#c8860a]" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#c8860a] uppercase mb-2">Adresse</p>
                <p className="text-2xl font-black text-[#1a0f0a] leading-tight">23, Grand Rue</p>
                <p className="text-lg font-semibold text-[#1a0f0a]/70">L-3730 Rumelange</p>
                <p className="text-sm text-[#1a0f0a]/50 mt-1">Luxembourg</p>
              </div>
              <a
                href="https://maps.google.com/?q=23+Grand+Rue+Rumelange+Luxembourg"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-[#c8860a] hover:text-[#1a0f0a] transition-colors"
              >
                Voir sur la carte →
              </a>
            </div>

            {/* Phone */}
            <div className="bg-[#1a0f0a] rounded-3xl p-8 shadow-sm flex flex-col gap-4 group hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-[#c8860a]/20 rounded-2xl flex items-center justify-center">
                <Phone className="w-7 h-7 text-[#c8860a]" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#c8860a] uppercase mb-2">Téléphone</p>
                <a href="tel:+35227913616" className="text-2xl font-black text-white leading-tight hover:text-[#c8860a] transition-colors block">
                  +352 27 91 36 16
                </a>
                <p className="text-sm text-white/50 mt-3 italic">Restons en contact avec l&apos;application Bimscard !</p>
              </div>
              <a
                href="tel:+35227913616"
                className="mt-auto inline-flex items-center justify-center gap-2 bg-[#c8860a] text-[#1a0f0a] font-black rounded-2xl px-6 py-3 hover:bg-[#c8860a]/90 transition-colors text-sm uppercase tracking-wide"
              >
                Appeler maintenant
              </a>
            </div>

            {/* Email */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#e8ddd0] flex flex-col gap-4 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-[#1a0f0a] rounded-2xl flex items-center justify-center">
                <Mail className="w-7 h-7 text-[#c8860a]" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#c8860a] uppercase mb-2">Email</p>
                <a href="mailto:info@amheim.lu" className="text-xl font-black text-[#1a0f0a] hover:text-[#c8860a] transition-colors break-all">
                  info@amheim.lu
                </a>
              </div>
              <a
                href="mailto:info@amheim.lu"
                className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-[#c8860a] hover:text-[#1a0f0a] transition-colors"
              >
                Envoyer un email →
              </a>
            </div>

            {/* Social */}
            <div className="bg-[#f0e8dc] rounded-3xl p-8 shadow-sm border border-[#e8ddd0] flex flex-col gap-4 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-[#1a0f0a] rounded-2xl flex items-center justify-center">
                <Instagram className="w-7 h-7 text-[#c8860a]" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#c8860a] uppercase mb-2">Réseaux Sociaux</p>
                <p className="text-lg font-black text-[#1a0f0a]">Suivez-nous</p>
                <p className="text-sm text-[#1a0f0a]/60 mt-1">Actualités, soirées et ambiance Am Heim</p>
              </div>
              <div className="mt-auto flex gap-3">
                <a
                  href="https://www.facebook.com/profile.php?id=100063510040553"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#1a0f0a] text-white font-bold rounded-2xl px-4 py-3 hover:bg-[#c8860a] transition-colors text-sm"
                >
                  <Facebook className="w-4 h-4" /> Facebook
                </a>
                <a
                  href="https://www.instagram.com/cafeamheim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#1a0f0a] text-white font-bold rounded-2xl px-4 py-3 hover:bg-[#c8860a] transition-colors text-sm"
                >
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
              </div>
            </div>

          </div>

          {/* Right: Hours */}
          <div className="lg:col-span-1">
            <div className="bg-[#1a0f0a] rounded-3xl p-8 shadow-sm h-full flex flex-col">
              <div className="w-14 h-14 bg-[#c8860a]/20 rounded-2xl flex items-center justify-center mb-6">
                <Clock className="w-7 h-7 text-[#c8860a]" />
              </div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#c8860a] uppercase mb-2">Horaires</p>
              <h2 className="text-2xl font-black text-white mb-8">Nous sommes ouverts</h2>

              <div className="space-y-4 flex-1">
                {[
                  { days: 'Lundi — Jeudi', hours: '09:00 — 01:00' },
                  { days: 'Vendredi — Samedi', hours: '09:00 — 03:00', highlight: true },
                  { days: 'Dimanche', hours: '09:00 — 01:00' },
                ].map(({ days, hours, highlight }) => (
                  <div
                    key={days}
                    className={`rounded-2xl px-5 py-4 flex justify-between items-center ${
                      highlight ? 'bg-[#c8860a] text-[#1a0f0a]' : 'bg-white/5 text-white'
                    }`}
                  >
                    <span className="font-semibold text-sm">{days}</span>
                    <span className="font-black text-sm">{hours}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-white/50 text-sm italic text-center">
                  7 jours sur 7 · Café, Brasserie & Plus
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 bg-white rounded-3xl p-10 border border-[#e8ddd0] text-center shadow-sm">
          <h3 className="text-3xl font-black text-[#1a0f0a] italic mb-3">Vous passez dans le coin ?</h3>
          <p className="text-[#1a0f0a]/60 text-lg mb-8 max-w-lg mx-auto">
            Am Heim est ouvert tous les jours. Venez prendre un verre, grignoter ou simplement passer un bon moment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://maps.google.com/?q=23+Grand+Rue+Rumelange+Luxembourg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#1a0f0a] text-white font-black rounded-2xl px-8 py-4 hover:bg-[#c8860a] hover:text-[#1a0f0a] transition-colors uppercase tracking-wide"
            >
              <MapPin className="w-5 h-5" /> Nous Trouver
            </a>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#1a0f0a] text-[#1a0f0a] font-black rounded-2xl px-8 py-4 hover:bg-[#1a0f0a] hover:text-white transition-colors uppercase tracking-wide"
            >
              Voir la Carte
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
