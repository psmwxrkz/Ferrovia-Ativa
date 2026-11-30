import { ThemeToggle } from "@/components/theme-toggle"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="border-b border-border/70">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
          <img src="/teg-logo.png" alt="Logo TEG" className="h-9 w-auto object-contain sm:h-11" />
          <div className="flex items-center gap-3">
            <img src="/teag-logo.png" alt="Logo TEAG" className="h-9 w-auto object-contain sm:h-11" />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <section aria-labelledby="disabled-title" className="w-full max-w-2xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Comunicado
          </p>
          <h1 id="disabled-title" className="text-3xl font-bold tracking-tight sm:text-5xl">
            SITE DESATIVADO
          </h1>
          <div className="mx-auto my-7 h-1 w-14 rounded-full bg-primary" aria-hidden="true" />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {"UTILIZAR A EXTENSÃO DE OCR DISPONIBILIZADA NO DISCO 'G:'"}
          </p>
        </section>
      </main>
    </div>
  )
}
