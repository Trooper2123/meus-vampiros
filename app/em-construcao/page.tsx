import Link from 'next/link'

export default function EmConstrucaoPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background px-5 py-10 text-foreground">
      <section className="w-full max-w-xl rounded-lg border border-border bg-card p-8 text-center">
        <p className="eyebrow">Arquivos da Noite</p>
        <h1 className="mt-3 font-serif text-4xl">Em construção</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Neste momento, a criação de fichas é a única área disponível.
        </p>
        <Link className="button-primary mt-6 inline-flex" href="/create-characters">
          Criar ficha
        </Link>
      </section>
    </main>
  )
}
