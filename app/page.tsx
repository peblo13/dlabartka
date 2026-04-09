'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ChevronDown, Sun, Zap, Battery, Leaf, TrendingUp, Shield, Gauge, ArrowRight, Check } from 'lucide-react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [calculatorData, setCalculatorData] = useState({
    monthlyBill: 500,
    roofArea: 50,
    sunHours: 4.5,
  });
  const [calculatorResult, setCalculatorResult] = useState({ savings: 0, payback: 0, production: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const monthlyProduction = (calculatorData.roofArea * calculatorData.sunHours * 4.5) / 1000;
    const yearlyProduction = monthlyProduction * 12;
    const yearlySavings = yearlyProduction * 1.5;
    const systemCost = 150000;
    const paybackPeriod = systemCost / yearlySavings;

    setCalculatorResult({
      savings: Math.round(yearlySavings),
      payback: Math.round(paybackPeriod * 10) / 10,
      production: Math.round(yearlyProduction),
    });
  }, [calculatorData]);

  const features = [
    {
      icon: Sun,
      title: 'Panele Fotowoltaiczne',
      description: 'Technologia najnowszej generacji z wydajnością do 22% w warunkach rzeczywistych. Nasze panele SolarPro wykorzystują technologię half-cut cell z diodami obwodowymi, zapewniając maksymalną wydajność nawet przy częściowym zacieniowaniu. Gwarantujemy trwałość przez 25 lat.',
      benefits: ['Gwarancja 25 lat na moc', 'Certyfikat IEC 61215', 'Odporność do -45°C']
    },
    {
      icon: Battery,
      title: 'Magazyny Energii',
      description: 'Przechowuj energię na dziś, używaj ją jutro. Baterie lioniowe o długiej żywotności i zaawansowanym systemie zarządzania temperaturą. Nasza bateria PowerVault 13 oferuje 13 kWh pojemności z 6000 cykli ładowania-rozładowania bez utraty wydajności.',
      benefits: ['Gwarancja 10 lat', 'Monitorowanie 24/7', '98% sprawność']
    },
    {
      icon: Zap,
      title: 'System Hybrydowy',
      description: 'Inteligentna integracja z siecią publiczną. Automatyczne przełączanie między źródłami energii. Nasze systemy wykorzystują AI do optymalizacji zużycia energii i maksymalizacji oszczędności. Urządzenie samo decyduje gdy kupować, sprzedawać lub magazynować energię.',
      benefits: ['Algorytm AI', 'Aplikacja mobilna', 'Integracja smart home']
    },
    {
      icon: Shield,
      title: 'Bezpieczeństwo i Ochrona',
      description: 'Systemy zabezpieczające przed przeciążeniami, zwarciami i przeskokami napięcia. Certyfikacja bezpieczeństwa klasy I. Wszystkie urządzenia przechodzą rygorystyczne testy zgodności i mają certyfikat CE. Monitoring w czasie rzeczywistym 24/7.',
      benefits: ['Certyfikacja CE', 'Ochrona od doziemienia', 'Monitoring real-time']
    },
    {
      icon: Leaf,
      title: 'Wpływ Ekologiczny',
      description: 'Zmniejsz emisję CO₂ o 50 ton rocznie. Jedna instalacja to równoważnik zasadzenia 800 drzew. Energia dla przyszłości - bez węgla, bez gazu, bez zanieczyszczeń. Dołącz do rewolucji czystej energii i pomóż planetcie.',
      benefits: ['Neutralne dla środowiska', 'Zmniejszenie emisji 50t/rok', 'Zielona przyszłość']
    },
    {
      icon: TrendingUp,
      title: 'Zwrot z Inwestycji',
      description: 'Średni zwrot z inwestycji w ciągu 6-8 lat. Po tym okresie energia jest praktycznie darmowa. Oszczędź od 50 000 do 100 000 PLN przez 25 lat eksploatacji. Inwestycja, która się opłaca i sprzyja środowisku.',
      benefits: ['ROI 6-8 lat', 'Oszczędności rosną', 'Wsparcie dotacji']
    },
  ];

  const stats = [
    { number: '50K+', label: 'Zadowolonych klientów na całym świecie' },
    { number: '500MW', label: 'Zainstalowanej mocy' },
    { number: '99.9%', label: 'Dostępności systemu' },
    { number: '25 lat', label: 'Gwarancji na panele' },
  ];

  const advantages = [
    'Bezpłatna analiza i wycena instalacji',
    'Gwarancja zadowolenia lub zwrot pieniędzy',
    'Montaż przez certyfikowanych techników',
    'Wsparcie 25 lat z serwisem',
    'Pomoc w uzyskaniu dotacji rządowych',
    'Gwarancja najlepszej ceny na rynku',
  ];

  return (
    <div className="overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-background" />
        
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl animate-pulse" style={{
          animation: 'float 8s ease-in-out infinite',
        }} />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent opacity-5 rounded-full blur-3xl animate-pulse" style={{
          animation: 'float 10s ease-in-out infinite 2s',
        }} />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-primary opacity-8 rounded-full blur-3xl" style={{
          animation: 'float 12s ease-in-out infinite 4s',
        }} />

        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle, rgba(34, 197, 94, 0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />

        <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'rgb(34, 197, 94)', stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: 'rgb(16, 185, 129)', stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="url(#lineGradient)" strokeWidth="2" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="url(#lineGradient)" strokeWidth="2" />
        </svg>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg glow-green flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              SolarVolt
            </span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#products" className="text-sm hover:text-primary transition">Produkty</a>
            <a href="#advantages" className="text-sm hover:text-primary transition">Zalety</a>
            <a href="#calculator" className="text-sm hover:text-primary transition">Kalkulator</a>
            <Link href="/about" className="text-sm hover:text-primary transition">O nas</Link>
            <Link href="/contact" className="text-sm hover:text-primary transition">Kontakt</Link>
          </div>
          <Link href="/contact" className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition text-sm font-medium">
            Bezpłatna Konsultacja
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-primary rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5,
                animationName: 'float',
                animationDuration: `${5 + Math.random() * 5}s`,
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8 inline-block">
            <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-medium">
              ✨ Przyszłość energii zaczyna się tutaj
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-balance">
            Energia <span className="bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
              z Przyszłości
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed text-pretty">
            Rewolucyjne rozwiązania solarne i magazyny energii dla tych, którzy marzą o niezależności energetycznej. Zarabiaj na własnej energii, chroniąc planetę. Technologia jutro, ceny dzisiaj.
          </p>

          <p className="text-base text-primary/80 mb-12 max-w-2xl mx-auto">
            Dołącz do 50 000+ zadowolonych klientów które już oszczędzają setki tysięcy złotych
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="#contact" className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition glow-green flex items-center justify-center gap-2">
              Zacznij Teraz
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#contact" className="px-8 py-4 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition">
              Pobierz Katalog
            </a>
          </div>

          <div className="relative h-96 flex items-center justify-center pointer-events-none">
            <div className="absolute w-80 h-80 bg-linear-to-br from-primary/20 to-accent/10 rounded-3xl blur-2xl" />
            <div className="absolute w-96 h-96 border border-primary/30 rounded-3xl" style={{
              transform: `translateY(${scrollY * 0.3}px)`,
            }}>
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <Sun className="w-32 h-32 text-primary mx-auto mb-4 animate-float" />
                  <p className="text-primary font-semibold">System SolarVolt</p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-primary" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-24 px-4 bg-card/10 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">O nas</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              SolarVolt tworzy instalacje fotowoltaiczne i systemy magazynowania energii, które zmniejszają rachunki, zwiększają niezależność i dbają o środowisko.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 bg-background border border-border rounded-3xl">
              <h3 className="text-xl font-bold mb-4">Doświadczenie</h3>
              <p className="text-muted-foreground leading-relaxed">
                Działamy na rynku energii odnawialnej z myślą o bezpieczeństwie, jakości montażu i trwałych oszczędnościach dla Twojego domu.
              </p>
            </div>
            <div className="p-8 bg-background border border-border rounded-3xl">
              <h3 className="text-xl font-bold mb-4">Kompleksowa obsługa</h3>
              <p className="text-muted-foreground leading-relaxed">
                Od audytu dachu przez projekt instalacji do serwisu i gwarancji — wszystko w jednym miejscu.
              </p>
            </div>
            <div className="p-8 bg-background border border-border rounded-3xl">
              <h3 className="text-xl font-bold mb-4">Transparentne warunki</h3>
              <p className="text-muted-foreground leading-relaxed">
                Jasne oferty, szybkie wyceny i brak ukrytych kosztów. Współpracujemy z klientami, którzy cenią rzetelność i jakość.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features/Products Section */}
      <section id="products" className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Produkty i Usługi</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Kompletne rozwiązania dla Twojej niezależności energetycznej. Od projektowania, instalacji, aż do serwisu - jesteśmy z Tobą na każdym etapie Twojej transformacji energetycznej.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group relative p-8 bg-card border border-border rounded-2xl hover:border-primary/50 transition cursor-pointer overflow-hidden"
                  onMouseEnter={() => setActiveFeature(index)}
                >
                  <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition" style={{
                    backgroundImage: 'radial-gradient(circle, rgba(34, 197, 94, 0.5) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }} />

                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mb-4 group-hover:glow-green transition">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-primary">
                          <Check className="w-4 h-4" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="relative py-24 px-4">  
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Galeria Realnych Instalacji</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Przykłady naszych instalacji paneli fotowoltaicznych i magazynów energii wykonanych w rzeczywistych warunkach.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="overflow-hidden rounded-3xl border border-border bg-background">
              <img src="https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80" alt="Profesjonalna instalacja paneli fotowoltaicznych na dachu" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">Instalacja dachowa</h3>
                <p className="text-sm text-muted-foreground">Wykończona instalacja PV na budynku mieszkalnym.</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-border bg-background">
              <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80" alt="Nowoczesne panele słoneczne w profesjonalnej instalacji" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">Zaawansowane panele</h3>
                <p className="text-sm text-muted-foreground">Wysokowydajne moduły fotowoltaiczne w realnym montażu.</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-border bg-background">
              <img src="https://images.unsplash.com/photo-1581091870620-268b5be08e4f?auto=format&fit=crop&w=1200&q=80" alt="Instalacja fotowoltaiczna dla dużego obiektu przemysłowego" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">Instalacja dla biznesu</h3>
                <p className="text-sm text-muted-foreground">Duży projekt PV dla obiektów przemysłowych i komercyjnych.</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-border bg-background">
              <img src="https://images.unsplash.com/photo-1521630561766-e6ffed986c88?auto=format&fit=crop&w=1200&q=80" alt="Profesjonalne panele słoneczne w nowoczesnej instalacji" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">Technologia magazynowa</h3>
                <p className="text-sm text-muted-foreground">Rozwiązania PV połączone z magazynowaniem energii.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section id="advantages" className="relative py-24 px-4 bg-card/30 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Dlaczego Wybrać SolarVolt?</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Jesteśmy liderem branży z ponad 25 latami doświadczenia w energetyce odnawialnej. Nasi klienci oszczędzają średnio 50 000 PLN w ciągu 25 lat.
              </p>
              <div className="space-y-4">
                {advantages.map((advantage, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground">{advantage}</span>
                  </div>
                ))}
              </div>
              <a href="#contact" className="inline-flex mt-12 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition glow-green">
                Dowiedz się Więcej
              </a>
            </div>
            <div className="relative h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10 rounded-3xl blur-2xl" />
              <div className="absolute inset-0 border border-primary/30 rounded-3xl backdrop-blur-sm flex items-center justify-center">
                <div className="text-center">
                  <Gauge className="w-32 h-32 text-primary mx-auto mb-4 animate-float" />
                  <p className="text-primary font-semibold">Wydajne i Niezawodne</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="relative py-24 px-4 bg-card/10 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nasze Poradniki</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Najnowsze wpisy o fotowoltaice, magazynach energii i praktycznych korzyściach dla domu.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <article className="p-8 bg-background border border-border rounded-3xl">
              <h3 className="text-xl font-bold mb-3">Jak obniżyć rachunki za prąd?</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Poznaj proste kroki do maksymalizacji oszczędności dzięki instalacji PV i magazynowi energii.
              </p>
              <a href="#contact" className="text-primary font-semibold hover:text-accent transition">Czytaj dalej →</a>
            </article>
            <article className="p-8 bg-background border border-border rounded-3xl">
              <h3 className="text-xl font-bold mb-3">Czym jest magazyn energii?</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Sprawdź, jak działa bateria do domu i kiedy warto ją zintegrować z instalacją PV.
              </p>
              <a href="#contact" className="text-primary font-semibold hover:text-accent transition">Czytaj dalej →</a>
            </article>
            <article className="p-8 bg-background border border-border rounded-3xl">
              <h3 className="text-xl font-bold mb-3">Czy warto inwestować w panele?</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Przeanalizuj zwrot inwestycji i zobacz, kiedy instalacja zaczyna się opłacać.
              </p>
              <a href="#contact" className="text-primary font-semibold hover:text-accent transition">Czytaj dalej →</a>
            </article>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Kalkulator Oszczędności</h2>
            <p className="text-muted-foreground text-lg">
              Sprawdź ile będziesz zarabiać na własnej energii
            </p>
          </div>

          <div className="p-8 md:p-12 bg-card border border-primary/30 rounded-3xl glow-green-lg">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* Monthly Bill Input */}
              <div>
                <label className="block text-sm font-semibold mb-4 text-primary">
                  Miesięczny rachunek za energię (PLN)
                </label>
                <input
                  type="number"
                  min="100"
                  max="5000"
                  value={calculatorData.monthlyBill}
                  onChange={(e) => setCalculatorData({ ...calculatorData, monthlyBill: Number(e.target.value) })}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                />
                <input
                  type="range"
                  min="100"
                  max="5000"
                  step="50"
                  value={calculatorData.monthlyBill}
                  onChange={(e) => setCalculatorData({ ...calculatorData, monthlyBill: Number(e.target.value) })}
                  className="w-full mt-2 cursor-pointer"
                />
              </div>

              {/* Roof Area Input */}
              <div>
                <label className="block text-sm font-semibold mb-4 text-primary">
                  Powierzchnia dachu (m²)
                </label>
                <input
                  type="number"
                  min="10"
                  max="200"
                  value={calculatorData.roofArea}
                  onChange={(e) => setCalculatorData({ ...calculatorData, roofArea: Number(e.target.value) })}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                />
                <input
                  type="range"
                  min="10"
                  max="200"
                  step="5"
                  value={calculatorData.roofArea}
                  onChange={(e) => setCalculatorData({ ...calculatorData, roofArea: Number(e.target.value) })}
                  className="w-full mt-2 cursor-pointer"
                />
              </div>

              {/* Sun Hours Input */}
              <div>
                <label className="block text-sm font-semibold mb-4 text-primary">
                  Średnie godziny słoneczne (h/dzień)
                </label>
                <input
                  type="number"
                  min="2"
                  max="8"
                  step="0.1"
                  value={calculatorData.sunHours}
                  onChange={(e) => setCalculatorData({ ...calculatorData, sunHours: Number(e.target.value) })}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                />
                <input
                  type="range"
                  min="2"
                  max="8"
                  step="0.1"
                  value={calculatorData.sunHours}
                  onChange={(e) => setCalculatorData({ ...calculatorData, sunHours: Number(e.target.value) })}
                  className="w-full mt-2 cursor-pointer"
                />
              </div>
            </div>

            {/* Results */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-background/50 border border-primary/30 rounded-xl text-center">
                <p className="text-muted-foreground text-sm mb-2">Roczna Produkcja</p>
                <p className="text-4xl font-bold text-primary">{calculatorResult.production.toLocaleString()}</p>
                <p className="text-muted-foreground text-sm mt-2">kWh/rok</p>
              </div>

              <div className="p-6 bg-background/50 border border-primary/30 rounded-xl text-center">
                <p className="text-muted-foreground text-sm mb-2">Roczne Oszczędności</p>
                <p className="text-4xl font-bold text-primary">{calculatorResult.savings.toLocaleString()}</p>
                <p className="text-muted-foreground text-sm mt-2">PLN/rok</p>
              </div>

              <div className="p-6 bg-background/50 border border-primary/30 rounded-xl text-center">
                <p className="text-muted-foreground text-sm mb-2">Zwrot Inwestycji</p>
                <p className="text-4xl font-bold text-primary">{calculatorResult.payback}</p>
                <p className="text-muted-foreground text-sm mt-2">lat</p>
              </div>
            </div>

            <p className="text-center text-muted-foreground text-sm mt-8">
              * Wyliczenia są szacunkowe i mogą się różnić w zależności od warunków lokalnych. Dokładną wycenę otrzymasz po bezpłatnej konsultacji.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative py-24 px-4 bg-card/10 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Najczęściej zadawane pytania</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Czytelne odpowiedzi na najczęściej pytania o instalacje PV, magazyny energii i oszczędności.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <details className="p-6 bg-background border border-border rounded-3xl">
              <summary className="cursor-pointer text-lg font-semibold">Ile kosztuje instalacja paneli?</summary>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Koszt zależy od mocy systemu oraz rodzaju dachu. Zwykle zaczyna się od około 30 000 PLN dla małych instalacji.
              </p>
            </details>
            <details className="p-6 bg-background border border-border rounded-3xl">
              <summary className="cursor-pointer text-lg font-semibold">Jak długo trwa montaż?</summary>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Montaż zajmuje zwykle 1-2 dni roboczych. Dodatkowe prace przygotowawcze są uwzględnione w harmonogramie. 
              </p>
            </details>
            <details className="p-6 bg-background border border-border rounded-3xl">
              <summary className="cursor-pointer text-lg font-semibold">Czy mogę dostać dofinansowanie?</summary>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Tak, pomagamy pozyskać dotacje i ulgi dla domów jednorodzinnych oraz firm. Wycena często obejmuje analizę możliwych ulg.
              </p>
            </details>
            <details className="p-6 bg-background border border-border rounded-3xl">
              <summary className="cursor-pointer text-lg font-semibold">Co obejmuje serwis?</summary>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Sprawdzamy wydajność, czystość paneli i stan instalacji. Oferujemy przeglądy roczne oraz szybko reagujący serwis gwarancyjny.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="absolute -left-32 -top-32 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl" />
          <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 relative z-10">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 md:p-8">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <p className="text-sm md:text-base text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="relative p-8 md:p-16 bg-card border border-primary/30 rounded-3xl overflow-hidden glow-green-lg">
              <div className="absolute inset-0 gradient-mesh" />
              <div className="relative z-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Przygotowany na Zmianę?</h2>
                <p className="text-lg text-muted-foreground mb-4 max-w-2xl mx-auto">
                  Dołącz do tysięcy klientów, którzy już korzystają z czystej, odnawialnej energii i zarabiają na jej produkcji. Bezpłatna, bezzobowiązkowa konsultacja czeka na Ciebie.
                </p>
                <p className="text-base text-primary/80 mb-12">
                  Wycena instalacji, analiza dachu i plan oszczędności - wszystko bezpłatnie!
                </p>
                <Link href="/contact" className="inline-flex px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition glow-green text-lg">
                  Zarezerwuj Bezpłatną Konsultację
                </Link>
              </div>
            </div>
            <div className="space-y-6 p-8 bg-background/80 border border-border rounded-3xl">
              <div>
                <h3 className="text-xl font-bold mb-3">Kontakt</h3>
                <p className="text-muted-foreground leading-relaxed">Napisz lub zadzwoń, a my odpowiemy w ciągu jednego dnia roboczego.</p>
              </div>
              <div className="rounded-3xl bg-card p-6 border border-border">
                <p className="text-sm uppercase tracking-[0.2em] text-primary mb-2">Email</p>
                <a href="mailto:kontakt@solarvolt.pl" className="text-lg font-semibold text-foreground hover:text-primary transition">kontakt@solarvolt.pl</a>
              </div>
              <div className="rounded-3xl bg-card p-6 border border-border">
                <p className="text-sm uppercase tracking-[0.2em] text-primary mb-2">Telefon</p>
                <a href="tel:+48123456789" className="text-lg font-semibold text-foreground hover:text-primary transition">+48 123 456 789</a>
              </div>
              <div className="rounded-3xl bg-card p-6 border border-border">
                <p className="text-sm uppercase tracking-[0.2em] text-primary mb-2">Adres</p>
                <p className="text-muted-foreground leading-relaxed">Warszawa, ul. Zielona 12</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-bold mb-4">Produkty</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#products" className="hover:text-primary transition">Panele słoneczne</a></li>
                <li><a href="#products" className="hover:text-primary transition">Baterie magazynowania</a></li>
                <li><a href="#products" className="hover:text-primary transition">Systemy hybrydowe</a></li>
                <li><a href="#products" className="hover:text-primary transition">Falowniki</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Firma</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-primary transition">O nas</Link></li>
                <li><Link href="/blog" className="hover:text-primary transition">Blog</Link></li>
                <li><Link href="/about#career" className="hover:text-primary transition">Kariera</Link></li>
                <li><Link href="/about#certyfikaty" className="hover:text-primary transition">Certyfikacje</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Wsparcie</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/contact" className="hover:text-primary transition">Pomoc i kontakt</Link></li>
                <li><Link href="/faq" className="hover:text-primary transition">FAQ</Link></li>
                <li><Link href="/faq" className="hover:text-primary transition">Dokumentacja</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition">Serwis</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Media Społeczne</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">Twitter/X</a></li>
                <li><a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">LinkedIn</a></li>
                <li><a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">Instagram</a></li>
                <li><a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">Facebook</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              <span className="font-bold">SolarVolt</span>
              <span className="text-muted-foreground">- Energia z Przyszłości</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2024 SolarVolt Sp. z o.o. Wszystkie prawa zastrzeżone. | <a href="/privacy" className="hover:text-primary">Polityka Prywatności</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
