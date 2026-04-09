import Link from 'next/link';

export default function FAQPage() {
  return (
    <main className="page-shell">
      <div className="page-container">
        <section className="page-section-card">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">FAQ</p>
          <h1 className="page-section-title">Najczęściej zadawane pytania</h1>
          <p className="page-lead">
            Odpowiadamy na najważniejsze pytania o instalacje PV, magazyny energii i współpracę z SolarVolt.
          </p>
        </section>

        <div className="grid gap-6">
          <details className="page-card-light">
            <summary className="cursor-pointer text-xl font-semibold">Ile kosztuje instalacja paneli?</summary>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Koszt zależy od mocy instalacji i typu dachu. Najmniejsze systemy zaczynają się od około 30 000 PLN, a ostateczna cena jest ustalana po audycie.
            </p>
          </details>
          <details className="page-card-light">
            <summary className="cursor-pointer text-xl font-semibold">Jak długo trwa montaż?</summary>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Standardowy montaż trwa 1-2 dni robocze. Dodatkowo planujemy czas na przygotowanie projektu i dostawę sprzętu.
            </p>
          </details>
          <details className="page-card-light">
            <summary className="cursor-pointer text-xl font-semibold">Czy mogę dostać dofinansowanie?</summary>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Tak. Pomagamy w pozyskaniu dotacji i ulg do instalacji PV dla osób prywatnych i firm.
            </p>
          </details>
          <details className="page-card-light">
            <summary className="cursor-pointer text-xl font-semibold">Jak działa magazyn energii?</summary>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Magazyn energii przechowuje nadmiar produkcji słonecznej, by wykorzystać ją później wieczorem lub w dni pochmurne.
            </p>
          </details>
        </div>

        <div className="rounded-3xl bg-card border border-border p-10">
          <h2 className="text-3xl font-bold mb-6">Masz dodatkowe pytanie?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Skontaktuj się z naszym zespołem, a przygotujemy odpowiedź dopasowaną do Twojego domu lub firmy.
          </p>
          <Link href="/contact" className="page-cta-link">
            Przejdź do kontaktu
          </Link>
        </div>
      </div>
    </main>
  );
}
