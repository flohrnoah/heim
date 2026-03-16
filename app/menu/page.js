import { Martini, Utensils, Coffee, GlassWater, IceCream, Wine, Clock } from 'lucide-react';

const menuItems = {
  cocktails: [
    { name: "Mojito", price: "6.50€", description: "Classic, Fraise, Framboise, Fruit de la Passion" },
    { name: "Gin Buck", price: "9.00€", description: "Gin, Ginger Ale, Citrons verts" },
    { name: "Lisbon Mule", price: "7.50€", description: "Licor Beirão, Citrons Verts, Menthe" },
    { name: "Russian Summer", price: "7.00€", description: "Vodka, Cassis, Prosecco" },
    { name: "« Flamingo »", price: "9.00€", description: "Gin fraise, Tonic rose" },
    { name: "Virgin Mojito", price: "4.50€" },
    { name: "Bora Bora Sans / Alcool", price: "4.50€" },
    { name: "Gin du Mois", price: "9.50€" },
    { name: "Moscow Mule", price: "7.50€" },
    { name: "Long Island Ice Tea", price: "8.00€" },
    { name: "Cuba Libre", price: "7.00€" },
    { name: "Tequila Sunrise", price: "6.50€" },
    { name: "Hugo", price: "7.00€" },
    { name: "Pina Colada", price: "7.00€" },
    { name: "Aperol Spritz", price: "7.00€" },
    { name: "Nordic mule", price: "10.00€" },
    { name: "Heim Cocktail", price: "7.00€", description: "Passoa, Vodka Red, Fruit de la Passion, Sirop Fraise" },
    { name: "Caipirinha", price: "6.50€", description: "Classic, Fraise, Framboise, Fruit de la Passion" },
    { name: "« Bomba »", price: "8.00€", description: "Rhum, Citrons Verts, Ginger Ale" }
  ],
    snacks: [
      { name: "Chicken Wings & Curly Fries", price: "14.00€", description: "Sur commande ou pour les matchs de Champions League" },
      { name: "Schnitzel, Frites, Salade", price: "14.00€", description: "Suggestion Midi" },
      { name: "Jambon Melon", price: "13.50€" },
      { name: "Plancha « Am Heim »", price: "28.00€", description: "Pour 2 pers. : Charcuteries & Fromages" },
      { name: "Salade de Saumon Crevettes", price: "14.00€", description: "Suggestion midi" },
      { name: "Salade de Poulet", price: "12.50€", description: "Suggestion Midi" },
      { name: "Bifana", price: "4.80€" },
    { name: "Lasagne maison", price: "12.50€" },
    { name: "Suggestion de la Semaine", price: "-" },
    { name: "Pizza Baguette", price: "3.90€" },
    { name: "Cabattino", price: "4.10€" },
    { name: "Croque Monsieur", price: "4.50€", description: "Fait maison" },
    { name: "« Hameschmier »", price: "9.00€", description: "Tartine traditionelle jambon cuit et jambon cru" },
    { name: "Boulette maison", price: "6.50€" },
    { name: "Schnitzel Baguette", price: "7.50€", description: "Escalope viennoise" }
  ],
  hotDrinks: [
    { name: "Cafe", price: "2.00€" },
    { name: "Chocky", price: "2.50€" },
    { name: "Thé Menthe", price: "2.20€" },
    { name: "Thé", price: "2.00€", description: "Citron, Camomille, Eglantier, Vert, Noir, Fruits Rouges" },
    { name: "Deca", price: "2.20€" },
    { name: "Cappuchino", price: "2.50€" },
    { name: "Lait Russe", price: "3.20€" },
    { name: "Double expresso", price: "3.80€" },
    { name: "Expresso", price: "2.00€" },
    { name: "Cappuchino Chantilly", price: "2.70€" }
  ],
  softs: [
    { name: "Viva", price: "2.00€" },
    { name: "Ice Tea", price: "2.00€", description: "Peche, Green" },
    { name: "Tonic Fever Tree", price: "2.50€" },
    { name: "Schweppes", price: "2.50€", description: "Lemon, Agrume, Mojito, Russian" },
    { name: "Jus de Fruits Looza", price: "2.00€" },
    { name: "Sumol", price: "2.50€" },
    { name: "Fritz-Kola", price: "2.50€", description: "Zuckerfrei, Zitrone, Orange, Apfel Kirch Holunder, Melone" },
    { name: "Coca Cola", price: "2.00€", description: "Zéro, light" },
    { name: "Rosport classic", price: "2.00€" },
    { name: "Rosport bleu 0,5l", price: "3.30€" },
    { name: "Rosport bleu", price: "2.00€" },
    { name: "Viva 0,5l", price: "3.30€" },
    { name: "Sprite", price: "2.00€" }
  ],
  glaces: [
    { name: "Café Glacé", price: "5.00€" },
    { name: "Ben & Jerry", price: "3.00€" },
    { name: "Magnum", price: "3.50€" },
    { name: "Cornetto", price: "2.50€" }
  ],
  gins: [
    { name: "Hendricks gin", price: "9.00€" },
    { name: "Malfy Gin", price: "9.00€" },
    { name: "London no 3", price: "8.50€" },
    { name: "Niemand", price: "10.00€" },
    { name: "Sir Chill", price: "10.50€" },
    { name: "Ampersand Fraise", price: "-" },
    { name: "Beefeater", price: "-" },
    { name: "Bull Dog", price: "8.00€" },
    { name: "Matterhorn", price: "10.00€" },
    { name: "Gold Grail", price: "11.00€" },
    { name: "Bobby'S Gin", price: "9.50€" },
    { name: "Supa Saya Gin", price: "8.00€" },
    { name: "Hendricks Midsummer", price: "9.00€" },
    { name: "Panda Gin", price: "11.00€" },
    { name: "Nordès Gin", price: "10.00€" },
    { name: "Copperhead Gin", price: "11.00€" },
    { name: "Copperhead Black Batch", price: "11.00€" },
    { name: "Liè Gin", price: "11.00€" },
    { name: "Gin Mare", price: "9.50€" },
    { name: "Gin Friends", price: "9.50€" },
    { name: "Adamus Gin", price: "13.50€" },
    { name: "Monkey 47", price: "11.00€" },
    { name: "Brockmans", price: "9.50€" }
  ]
};

const preOrderItems = [
  "Jambon, frites et salade",
  "Bouchée à la Reine",
  "Assiette Maison(froid), frites et salade",
  "Cordon Bleu nature ou crème champignons",
  "Escalope viennoise"
];

export default function MenuPage() {
  return (
    <div className="py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-accent/5 -z-10 rounded-l-[10rem] blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24 space-y-4">
          <span className="text-accent font-black uppercase tracking-[0.4em] text-sm italic">Authenticité & Tradition</span>
          <h1 className="text-6xl md:text-8xl font-black text-primary uppercase tracking-tighter leading-none italic">Notre Carte</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto italic font-medium">
            Des cocktails signatures aux snacks faits maison, découvrez toutes les saveurs de Am Heim.
          </p>
        </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Section Cocktails */}
            <section className="bg-card/40 backdrop-blur-md p-8 rounded-[2.5rem] shadow-sm border border-border/50 hover:shadow-lg transition-all duration-500">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-accent rounded-xl shadow-lg shadow-accent/20">
                  <Martini className="text-white w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight italic">Cocktails</h2>
              </div>
              <div className="space-y-6">
                {menuItems.cocktails.map((item, i) => (
                  <MenuItem key={i} {...item} />
                ))}
              </div>
            </section>

            {/* Section Petite Restauration */}
            <section className="bg-card/40 backdrop-blur-md p-8 rounded-[2.5rem] shadow-sm border border-border/50 hover:shadow-lg transition-all duration-500 lg:translate-y-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-primary rounded-xl shadow-lg shadow-primary/20">
                  <Utensils className="text-white w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight italic">Restauration</h2>
              </div>
              <div className="space-y-6">
                {menuItems.snacks.map((item, i) => (
                  <MenuItem key={i} {...item} />
                ))}

                <div className="mt-12 pt-8 border-t-2 border-dotted border-border">
                  <div className="flex items-center gap-3 mb-6">
                    <Clock className="w-5 h-5 text-accent" />
                    <h3 className="font-black uppercase italic text-lg">Sur Commande</h3>
                  </div>
                  <ul className="space-y-3">
                    {preOrderItems.map((item, i) => (
                      <li key={i} className="text-muted-foreground italic font-medium flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Section Gin Tonics */}
            <section className="bg-card/40 backdrop-blur-md p-8 rounded-[2.5rem] shadow-sm border border-border/50 hover:shadow-lg transition-all duration-500">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-accent rounded-xl shadow-lg shadow-accent/20">
                  <Wine className="text-white w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight italic">Gin Tonic</h2>
              </div>
              <div className="space-y-6">
                {menuItems.gins.map((item, i) => (
                  <MenuItem key={i} {...item} />
                ))}
              </div>
            </section>

            {/* Section Boissons Chaudes */}
            <section className="bg-card/40 backdrop-blur-md p-8 rounded-[2.5rem] shadow-sm border border-border/50 hover:shadow-lg transition-all duration-500">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-primary rounded-xl shadow-lg shadow-primary/20">
                  <Coffee className="text-white w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight italic">Chaud</h2>
              </div>
              <div className="space-y-6">
                {menuItems.hotDrinks.map((item, i) => (
                  <MenuItem key={i} {...item} />
                ))}
              </div>
            </section>

            {/* Section Soft Drinks */}
            <section className="bg-card/40 backdrop-blur-md p-8 rounded-[2.5rem] shadow-sm border border-border/50 hover:shadow-lg transition-all duration-500 lg:translate-y-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-accent rounded-xl shadow-lg shadow-accent/20">
                  <GlassWater className="text-white w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight italic">Softs</h2>
              </div>
              <div className="space-y-6">
                {menuItems.softs.map((item, i) => (
                  <MenuItem key={i} {...item} />
                ))}
              </div>
            </section>

            {/* Section Glaces */}
            <section className="bg-card/40 backdrop-blur-md p-8 rounded-[2.5rem] shadow-sm border border-border/50 hover:shadow-lg transition-all duration-500">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-primary rounded-xl shadow-lg shadow-primary/20">
                  <IceCream className="text-white w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight italic">Glaces</h2>
              </div>
              <div className="space-y-6">
                {menuItems.glaces.map((item, i) => (
                  <MenuItem key={i} {...item} />
                ))}
              </div>
            </section>
          </div>

        <div className="mt-32 bg-primary p-12 md:p-20 rounded-[4rem] text-center border border-border relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center opacity-10 group-hover:scale-110 transition-transform duration-2000"></div>
          <p className="text-3xl md:text-5xl font-black italic text-white uppercase tracking-tighter leading-tight relative z-10">
            &quot;Soutenez nos vignerons et brasseurs locaux. <br />La qualité luxembourgeoise dans chaque verre.&quot;
          </p>
        </div>
      </div>
    </div>
  );
}

function MenuItem({ name, price, description }) {
  return (
    <div className="group cursor-default">
      <div className="flex justify-between items-baseline gap-2">
        <h3 className="font-black text-base uppercase tracking-tight group-hover:text-accent transition-colors leading-tight">{name}</h3>
        <div className="flex-grow border-b-2 border-dotted border-border group-hover:border-accent/30 transition-colors"></div>
        <span className="text-primary font-black text-base whitespace-nowrap">{price}</span>
      </div>
      {description && <p className="text-muted-foreground italic font-medium leading-relaxed text-xs mt-1">{description}</p>}
    </div>
  );
}
