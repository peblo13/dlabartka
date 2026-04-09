import Link from 'next/link';

export default function ContactPage() {
  return (
    <main className="page-shell">
      <div className="page-container grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <section className="page-section-card">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Kontakt</p>
          <h1 className="page-section-title">Porozmawiajmy o Twojej instalacji</h1>
          <p className="page-lead mb-8">
            Wypełnij formularz, a nasz zespół energetyczny skontaktuje się z Tobą w ciągu jednego dnia roboczego.
          </p>
          <div className="space-y-6">
            <div className="rounded-3xl bg-background border border-border p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-2">Email</p>
              <a href="mailto:kontakt@solarvolt.pl" className="text-lg font-semibold text-foreground hover:text-primary transition">kontakt@solarvolt.pl</a>
            </div>
            <div className="rounded-3xl bg-background border border-border p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-2">Telefon</p>
              <a href="tel:+48123456789" className="text-lg font-semibold text-foreground hover:text-primary transition">+48 123 456 789</a>
            </div>
            <div className="rounded-3xl bg-background border border-border p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-2">Adres</p>
              <p className="text-muted-foreground leading-relaxed">Warszawa, ul. Zielona 12</p>
            </div>
          </div>
        </section>

        <section className="page-card">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold mb-2 text-primary">Imię i nazwisko</label>
              <input id="name" type="text" placeholder="Twoje imię" className="w-full px-4 py-3 bg-input border border-border rounded-3xl text-foreground focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2 text-primary">Email</label>
              <input id="email" type="email" placeholder="twój@email.pl" className="w-full px-4 py-3 bg-input border border-border rounded-3xl text-foreground focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2 text-primary">Wiadomość</label>
              <textarea id="message" rows={6} placeholder="Opisz swoje potrzeby" className="w-full px-4 py-3 bg-input border border-border rounded-3xl text-foreground focus:outline-none focus:border-primary" />
            </div>
            <button type="submit" className="inline-flex w-full justify-center px-8 py-4 bg-primary text-primary-foreground rounded-3xl font-semibold hover:opacity-90 transition">
              Wyślij wiadomość
            </button>
          </form>
        </section>
      </div>
      <div className="mt-10 text-center">
        <Link href="/" className="page-link-accent">Wróć na stronę główną</Link>
      </div>
    </main>
  );
}
