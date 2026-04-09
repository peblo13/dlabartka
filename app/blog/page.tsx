import Link from 'next/link';

export default function BlogPage() {
  return (
    <main className="page-shell">
      <div className="page-container">
        <section className="page-section-card">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Blog</p>
          <h1 className="page-section-title">Poradniki i nowości SolarVolt</h1>
          <p className="page-lead">
            Znajdziesz tu praktyczne treści o fotowoltaice, magazynach energii i optymalizacji kosztów w domu i firmie.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-3xl bg-background border border-border p-8 shadow-sm">
            <span className="text-sm uppercase tracking-[0.18em] text-primary">Poradnik</span>
            <h2 className="text-2xl font-semibold mt-4 mb-3">Jak obniżyć rachunki za prąd?</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Poznaj kroki, które pozwolą Ci maksymalnie wykorzystać energię słoneczną i zminimalizować koszty energii elektrycznej.
            </p>
            <Link href="/contact" className="page-link-accent">Skontaktuj się →</Link>
          </article>
          <article className="rounded-3xl bg-background border border-border p-8 shadow-sm">
            <span className="text-sm uppercase tracking-[0.18em] text-primary">Poradnik</span>
            <h2 className="text-2xl font-semibold mt-4 mb-3">Magazyn energii krok po kroku</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Zobacz, jak działa magazyn energii i jakie korzyści niesie dla domu z własną instalacją PV.
            </p>
            <Link href="/contact" className="page-link-accent">Skontaktuj się →</Link>
          </article>
          <article className="rounded-3xl bg-background border border-border p-8 shadow-sm">
            <span className="text-sm uppercase tracking-[0.18em] text-primary">Poradnik</span>
            <h2 className="text-2xl font-semibold mt-4 mb-3">Zwrot inwestycji w PV</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Przeanalizujemy okres zwrotu inwestycji i pokażemy, kiedy instalacja fotowoltaiczna zaczyna realnie oszczędzać.
            </p>
            <Link href="/contact" className="page-link-accent">Skontaktuj się →</Link>
          </article>
        </div>

        <div className="page-card">
          <h2 className="text-3xl font-bold mb-6">Chcesz więcej wpisów?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Już wkrótce dodamy więcej artykułów oraz case study z naszych instalacji. Jeśli chcesz otrzymać powiadomienie, skontaktuj się z nami.
          </p>
          <Link href="/contact" className="page-cta-link">
            Napisz do nas
          </Link>
        </div>
      </div>
    </main>
  );
}
