import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1a0f0a] text-[#f8f5f0] border-t-8 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          
          {/* Brand Column */}
            <div className="space-y-8">
              <Link href="/" className="group flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-accent/20 group-hover:border-accent transition-all duration-500 transform group-hover:rotate-3 shadow-2xl">
                  <Image 
                    src="/logo.jpg" 
                    alt="Am Heim Logo" 
                    fill 
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col -space-y-1">
                    <span className="text-3xl font-black tracking-tighter text-accent uppercase italic">Am Heim</span>
                    <span className="text-xs font-bold tracking-[0.3em] text-white/40 uppercase">Café | Brasserie</span>
                  </div>
              </Link>
              <p className="text-lg opacity-70 italic leading-relaxed font-medium">
                Votre escale conviviale à Rumelange. L&apos;esprit de la Minette rencontre la chaleur d&apos;un foyer luxembourgeois.
              </p>
            <div className="flex gap-4">
              {[
                { icon: Facebook, href: "https://www.facebook.com/profile.php?id=100063510040553" },
                { icon: Instagram, href: "https://www.instagram.com/cafeamheim" }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="p-3 bg-accent/10 rounded-xl text-accent hover:bg-accent hover:text-[#1a0f0a] transition-all transform hover:scale-110 hover:-translate-y-1">
                   <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="text-xl font-black uppercase tracking-[0.2em] text-accent mb-10 border-b-2 border-accent/20 pb-4 inline-block">Plan du Site</h3>
            <ul className="space-y-5 text-lg font-bold">
              {[
                { name: 'Accueil', href: '/' },
                { name: 'Présentation', href: '/a-propos' },
                { name: 'Notre Carte', href: '/menu' },
                { name: "Livre d'or", href: '/livre-dor' },
                { name: 'Nous Situer', href: '/nous-situer' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="opacity-60 hover:opacity-100 hover:text-accent transition-all flex items-center gap-3 group">
                    <span className="w-2 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xl font-black uppercase tracking-[0.2em] text-accent mb-10 border-b-2 border-accent/20 pb-4 inline-block">Retrouvez-nous</h3>
            <div className="space-y-8 text-lg opacity-70 font-medium">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors">
                    <MapPin className="text-accent w-6 h-6" />
                  </div>
                  <p className="leading-relaxed">23, Grand Rue<br />L-3730 - RUMELANGE<br />Luxembourg</p>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors">
                    <Phone className="text-accent w-6 h-6" />
                  </div>
                  <p>+352 27 91 36 16</p>
                </div>
                <div className="pt-4">
                  <p className="text-sm font-bold text-accent italic">Restons en contact avec l&apos;application Bimscard!</p>
                </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors">
                  <Mail className="text-accent w-6 h-6" />
                </div>
                <p>info@amheim.lu</p>
              </div>
            </div>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-xl font-black uppercase tracking-[0.2em] text-accent mb-10 border-b-2 border-accent/20 pb-4 inline-block">Newsletter</h3>
            <p className="text-lg opacity-70 mb-8 italic font-medium leading-relaxed">Restez informé de nos soirées spéciales et suggestions.</p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="votre@email.com" 
                className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-5 pr-16 text-lg focus:outline-none focus:border-accent transition-all font-medium italic placeholder:text-white/20"
              />
              <button className="absolute right-2 top-2 bottom-2 w-12 bg-accent text-[#1a0f0a] rounded-xl flex items-center justify-center hover:scale-105 transition-all shadow-lg active:scale-95 group-hover:rotate-6">
                <Send className="w-5 h-5" />
              </button>
            </form>
            <div className="mt-12 flex flex-col gap-4">
               <a href="#" className="text-xs opacity-40 hover:opacity-100 transition-opacity flex items-center gap-3 group">
                  <div className="w-8 h-[1px] bg-white/20 group-hover:w-12 group-hover:bg-accent transition-all"></div>
                  Design by <span className="font-bold text-accent">Markeasy</span>
               </a>
               <p className="text-[10px] font-bold opacity-30 tracking-widest uppercase">&copy; {new Date().getFullYear()} Café Am Heim. Tous droits réservés.</p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
