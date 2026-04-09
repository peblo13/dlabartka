import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="page-shell">
      <div className="page-container">
        <div className="page-card shadow-lg max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">Polityka Prywatności</h1>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Twoja prywatność jest dla nas ważna. W tej polityce opisujemy, jakie dane zbieramy, w jakim celu je wykorzystujemy i jak je chronimy.
          </p>
          <section className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Gromadzenie danych</h2>
              <p className="text-muted-foreground leading-relaxed">
                Zbieramy tylko niezbędne dane kontaktowe, które poda nam użytkownik w formularzu kontaktowym. Nie udostępniamy ich osobom trzecim bez zgody.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-2">Wykorzystywanie danych</h2>
              <p className="text-muted-foreground leading-relaxed">
                Dane są wykorzystywane wyłącznie do kontaktu oraz przygotowania indywidualnej oferty. Możesz poprosić o ich usunięcie w dowolnym momencie.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-2">Bezpieczeństwo</h2>
              <p className="text-muted-foreground leading-relaxed">
                Stosujemy standardowe środki ochrony, aby Twoje dane były bezpieczne. Dane przechowywane są w sposób chroniony przed nieautoryzowanym dostępem.
              </p>
            </div>
          </section>
          <div className="mt-10">
            <Link href="/" className="page-cta-link">
              Powrót do strony głównej
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
