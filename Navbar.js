"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Présentation', href: '/a-propos' },
    { name: 'Notre Carte', href: '/menu' },
    { name: "Livre d'or", href: '/livre-dor' },
    { name: 'Nous Situer', href: '/nous-situer' },
    { name: 'Contact', href: '/contact' },
    { name: 'Web Angel', href: '/web-angel' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-background/90 backdrop-blur-md border-b border-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-18 items-center">
            <div className="flex-shrink-0 flex items-center group">
              <Link href="/" className="flex items-center gap-3 group-hover:scale-105 transition-transform">
                <div className="relative w-12 h-12 rounded-lg overflow-hidden border-2 border-accent/20 group-hover:border-accent transition-colors">
                  <Image 
                    src="/logo.jpg" 
                    alt="Am Heim Logo" 
                    fill 
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col -space-y-1">
                  <span className="text-xl font-black tracking-tighter text-primary uppercase">Am Heim</span>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase">Café - Brasserie</span>
                </div>
              </Link>
            </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-center space-x-10">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href} 
                    className="text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors relative group py-2"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                ))}
              </div>
            </div>

          {/* Social Icons - Desktop */}
          <div className="hidden lg:flex items-center gap-3 ml-6">
            <a href="https://www.instagram.com/cafeamheim" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-accent transition-colors duration-300">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/profile.php?id=100063510040553" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-accent transition-colors duration-300">
              <Facebook className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-primary hover:text-accent transition-colors p-2"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-screen border-b border-border' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-4 pb-8 space-y-4 bg-background">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-4 py-3 text-lg font-bold uppercase tracking-widest border-b border-border/50 last:border-0"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex gap-4 px-4 pt-4">
              <a href="https://www.instagram.com/cafeamheim" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-accent transition-colors">
                <Instagram className="w-5 h-5" /> Instagram
              </a>
              <a href="https://www.facebook.com/profile.php?id=100063510040553" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-accent transition-colors">
                <Facebook className="w-5 h-5" /> Facebook
              </a>
            </div>
          </div>
        </div>
    </nav>
  );
}
