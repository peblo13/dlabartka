import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="page-shell">
      <div className="page-container">
        <section className="page-section-card">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">O nas</p>
          <h1 className="page-section-title">SolarVolt — Twój partner w energii odnawialnej</h1>
          <p className="page-lead">
            SolarVolt projektuje i montuje instalacje fotowoltaiczne oraz magazyny energii dla domów i firm. Dzięki naszym rozwiązaniom klienci zmniejszają rachunki, zdobywają niezależność energetyczną i inwestują w przyszłość.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          <div className="p-8 bg-background border border-border rounded-3xl">
            <h2 className="text-2xl font-semibold mb-4">Nasza misja</h2>
            <p className="text-muted-foreground leading-relaxed">
              Dążymy do tego, aby zielona energia była dostępna i prosta dla każdego. Stawiamy na jakość, przejrzyste warunki i szybki zwrot inwestycji.
            </p>
          </div>
          <div className="p-8 bg-background border border-border rounded-3xl">
            <h2 className="text-2xl font-semibold mb-4">Nasze wartości</h2>
            <p className="text-muted-foreground leading-relaxed">
              Jakość, uczciwość i wsparcie klienta to podstawy naszej pracy. Każdy projekt traktujemy indywidualnie, od audytu do serwisu.
            </p>
          </div>
          <div className="p-8 bg-background border border-border rounded-3xl">
            <h2 className="text-2xl font-semibold mb-4">Nasze osiągnięcia</h2>
            <p className="text-muted-foreground leading-relaxed">
              Zrealizowaliśmy setki instalacji PV i magazynów energii. Dzięki naszym systemom klienci osiągają realne oszczędności przez wiele lat.
            </p>
          </div>
        </section>

        <section id="career" className="page-card">
          <h2 className="text-4xl font-bold mb-6">Kariera w SolarVolt</h2>
          <p className="text-muted-foreground leading-relaxed text-lg mb-6">
            Jeśli chcesz pracować przy nowoczesnych instalacjach PV i magazynach energii, dołącz do naszego zespołu. Poszukujemy monterów, projektantów i specjalistów serwisu.
          </p>
          <ul className="space-y-3 text-muted-foreground">
            <li>Praca w dynamicznej branży OZE</li>
            <li>Szkolenia techniczne i wsparcie specjalistów</li>
            <li>Elastyczne godziny i stabilne warunki</li>
          </ul>
        </section>

        <section id="certyfikaty" className="page-card-light">
          <h2 className="text-4xl font-bold mb-6">Certyfikacje i jakość</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-2xl font-semibold mb-3">Normy i bezpieczeństwo</h3>
              <p className="text-muted-foreground leading-relaxed">
                Pracujemy zgodnie z certyfikatami IEC, CE oraz lokalnymi wymogami instalacyjnymi. Wszystkie systemy są testowane pod kątem bezpieczeństwa i odporności.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3">Gwarancja i serwis</h3>
              <p className="text-muted-foreground leading-relaxed">
                Oferujemy gwarancję na moduły fotowoltaiczne, inwertery i montaż. Zapewniamy serwis roczny oraz monitoring działania instalacji.
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-muted-foreground max-w-2xl">
            Chcesz poznać szczegóły współpracy, umówić audyt dachu lub dowiedzieć się więcej o naszej technologii? Skontaktuj się z nami.
          </p>
          <Link href="/contact" className="page-cta-link">
            Przejdź do kontaktu
          </Link>
        </div>
      </div>
    </main>
  );
}
