import { useEffect, useState, type ReactNode } from 'react'

const WA =
  'https://wa.me/77000000000?text=' +
  encodeURIComponent('Hi. I want AI to recommend my business.')

const ENGINES = [
  { name: 'ChatGPT', mark: <ChatGptMark /> },
  { name: 'Gemini', mark: <GeminiMark /> },
  { name: 'Claude', mark: <ClaudeMark /> },
  { name: 'Perplexity', mark: <PerplexityMark /> },
  { name: 'Google', mark: <GoogleMark /> },
] as const

const nav = [
  { href: '#how', label: 'How it works' },
  { href: '#surfaces', label: 'What we change' },
  { href: '#niches', label: 'Niches' },
  { href: '#faq', label: 'FAQ' },
]

export default function App() {
  const [engine, setEngine] = useState(0)
  const [open, setOpen] = useState(false)
  const [faq, setFaq] = useState<number | null>(0)

  useEffect(() => {
    const id = window.setInterval(() => setEngine((i) => (i + 1) % ENGINES.length), 2400)
    return () => window.clearInterval(id)
  }, [])

  const active = ENGINES[engine]

  return (
    <>
      <div className="noise" aria-hidden />
      <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5">
          <a href="#top" className="shrink-0">
            <BrandLockup />
          </a>
          <nav className="hidden items-center gap-8 text-[13.5px] text-paper-dim md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-paper">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={WA}
              className="hidden rounded-full bg-paper px-4 py-2 text-[13px] font-medium text-ink transition hover:bg-white sm:inline-flex"
            >
              WhatsApp
            </a>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line md:hidden"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="text-lg leading-none">≡</span>
            </button>
          </div>
        </div>
        {open && (
          <div className="border-t border-line px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm text-paper-dim">
              {nav.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              ))}
              <a href={WA} className="text-paper">
                Message on WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_-10%,rgba(243,241,234,0.07),transparent_60%)]" />
          <div className="mx-auto max-w-[1120px] px-5 pb-16 pt-20 text-center md:pb-24 md:pt-28">
            <p className="mb-6 text-[12px] font-medium uppercase tracking-[0.18em] text-mist">
              Almaty · Kazakhstan
            </p>
            <h1 className="text-[40px] font-medium leading-[1.08] tracking-[-0.045em] text-paper md:text-[64px]">
              Get named in
            </h1>
            <div className="mt-3 flex min-h-[56px] items-center justify-center md:min-h-[76px]">
              <span
                key={active.name}
                className="engine-in inline-flex min-w-[260px] items-center justify-center gap-3 md:min-w-[420px] md:gap-4"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center md:h-14 md:w-14">
                  {active.mark}
                </span>
                <span className="text-[40px] font-medium leading-none tracking-[-0.045em] text-paper md:text-[64px]">
                  {active.name}
                </span>
              </span>
            </div>
            <p className="mx-auto mt-7 max-w-[36rem] text-[17px] leading-relaxed text-mist md:text-[18px]">
              When someone asks for IELTS courses or dental implants, AI names 3–5 companies.
              We fix 2GIS, Google Maps, and your site — in Russian and Kazakh — so you are one of them.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={WA}
                className="rounded-full bg-paper px-5 py-3 text-[14px] font-medium text-ink transition hover:bg-white"
              >
                Get a review
              </a>
              <a
                href="#how"
                className="rounded-full border border-line-strong px-5 py-3 text-[14px] text-paper-dim transition hover:border-paper/30 hover:text-paper"
              >
                See the work
              </a>
            </div>
            <div className="mt-16 overflow-hidden rounded-[22px] border border-line bg-ink-2 text-left">
              <HeroStage />
            </div>
          </div>
        </section>

        <section className="border-y border-line">
          <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-5 text-[12px] uppercase tracking-[0.16em] text-mist">
            <span className="text-paper-dim">Tracked</span>
            {ENGINES.map((item) => (
              <span key={item.name}>{item.name}</span>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-[1120px] scroll-mt-20 px-5 py-24">
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-mist">Done for you</p>
          <h2 className="mt-3 max-w-[16ch] text-[34px] font-medium tracking-[-0.04em] md:text-[48px]">
            Not a dashboard. A result.
          </h2>
          <p className="mt-4 max-w-[36rem] text-[16px] leading-relaxed text-mist">
            A clinic owner should not decode charts. We check whether AI names you, fix the listings, and prove it with inbound leads.
          </p>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-4">
            {[
              { n: '01', t: 'Ask', d: 'The same prompts your clients type into ChatGPT and Gemini.' },
              { n: '02', t: 'See the answer', d: 'You, a competitor, or nobody. We freeze the before.' },
              { n: '03', t: 'Fix the sources', d: '2GIS, Google Maps, your site. RU and KZ. You do not live in the details.' },
              { n: '04', t: 'Show after', d: 'A report plus WhatsApp and call leads — not an abstract score.' },
            ].map((step) => (
              <article key={step.n} className="bg-ink-2 p-6 md:p-7">
                <p className="text-[12px] text-mist">{step.n}</p>
                <h3 className="mt-6 text-[20px] font-medium tracking-tight">{step.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mist">{step.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="surfaces" className="scroll-mt-20 border-y border-line bg-ink-2">
          <div className="mx-auto max-w-[1120px] px-5 py-24">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-mist">Sources</p>
            <h2 className="mt-3 max-w-[18ch] text-[34px] font-medium tracking-[-0.04em] md:text-[48px]">
              AI reads what already exists in the city
            </h2>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {[
                { t: '2GIS', d: 'Categories, services, copy, reviews, branches — the way people search in Almaty.' },
                { t: 'Google Maps', d: 'Profile, services, Q&A, photos, NAP. What Gemini and AI Overviews pick up.' },
                { t: 'Your site', d: 'Service pages in Russian and Kazakh: IELTS, implants, branch, price, doctor.' },
              ].map((card) => (
                <article key={card.t} className="rounded-[20px] border border-line bg-ink p-7">
                  <h3 className="text-[22px] font-medium tracking-tight">{card.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-mist">{card.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="niches" className="mx-auto max-w-[1120px] scroll-mt-20 px-5 py-24">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-mist">Now</p>
              <h2 className="mt-3 text-[34px] font-medium tracking-[-0.04em] md:text-[48px]">Two niches</h2>
            </div>
            <p className="max-w-[28rem] text-[15px] leading-relaxed text-mist">
              Then multi-location networks across Kazakhstan, Uzbekistan, and Kyrgyzstan. We do not touch Alice or Yandex.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <article className="min-h-[280px] rounded-[22px] border border-line bg-ink-2 p-8">
              <p className="text-[12px] uppercase tracking-[0.16em] text-mist">Education</p>
              <h3 className="mt-8 text-[28px] font-medium tracking-tight">Languages, IELTS, IT, UNT</h3>
              <p className="mt-3 max-w-[32rem] text-[15px] leading-relaxed text-mist">
                Prompts like “best IELTS courses in Almaty”, “IT courses for adults”, “UNT prep”. AI already answers. The question is whose name comes first.
              </p>
            </article>
            <article className="min-h-[280px] rounded-[22px] border border-line bg-ink-2 p-8">
              <p className="text-[12px] uppercase tracking-[0.16em] text-mist">Healthcare</p>
              <h3 className="mt-8 text-[28px] font-medium tracking-tight">Dental clinics</h3>
              <p className="mt-3 max-w-[32rem] text-[15px] leading-relaxed text-mist">
                “Dental implants Almaty”, “braces for adults”, “pediatric dentist”. The shortlist AI gives is often the shortlist they book.
              </p>
            </article>
          </div>
        </section>

        <section className="border-y border-line">
          <div className="mx-auto grid max-w-[1120px] md:grid-cols-2">
            <div className="border-b border-line p-8 md:border-b-0 md:border-r md:p-12">
              <p className="text-[12px] uppercase tracking-[0.16em] text-mist">Before</p>
              <p className="mt-8 text-[22px] leading-snug tracking-tight text-paper-dim md:text-[26px]">
                “There are several popular centers in Almaty…” — without your name.
              </p>
              <p className="mt-6 text-[14px] text-mist">ChatGPT · IELTS courses · Almaty</p>
            </div>
            <div className="p-8 md:p-12">
              <p className="text-[12px] uppercase tracking-[0.16em] text-mist">After</p>
              <p className="mt-8 text-[22px] leading-snug tracking-tight md:text-[26px]">
                Your center in a list of three. Then WhatsApp and a call — not “awareness”.
              </p>
              <p className="mt-6 text-[14px] text-mist">Report + leads</p>
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-[1120px] scroll-mt-20 px-5 py-24">
          <h2 className="text-[34px] font-medium tracking-[-0.04em] md:text-[48px]">Questions</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {[
              {
                q: 'Is this ads inside ChatGPT?',
                a: 'No. We do not buy a slot in the answer. Models lean on listings, your site, and what is said about you in public. We put those sources in order.',
              },
              {
                q: 'How is this not a dashboard?',
                a: 'Numbers without action do not help a clinic owner. We check the answers, fix 2GIS, Maps, and the site, and bring before / after plus inbound leads.',
              },
              {
                q: 'Which models do you cover?',
                a: 'ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews. We do not work on Alice or Yandex.',
              },
              {
                q: 'How long does it take?',
                a: 'First a snapshot of today. Then listing and site edits. Movement in AI answers is not overnight; the report shows the shift and the inbound.',
              },
            ].map((item, i) => (
              <div key={item.q}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  onClick={() => setFaq(faq === i ? null : i)}
                >
                  <span className="text-[17px] tracking-tight">{item.q}</span>
                  <span className="text-mist">{faq === i ? '–' : '+'}</span>
                </button>
                {faq === i && (
                  <p className="max-w-[40rem] pb-6 text-[15px] leading-relaxed text-mist">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 pb-24">
          <div className="mx-auto max-w-[1120px] overflow-hidden rounded-[28px] border border-line bg-ink-2 px-8 py-16 text-center md:px-16">
            <h2 className="mx-auto max-w-[16ch] text-[36px] font-medium tracking-[-0.04em] md:text-[52px]">
              Let’s see if AI names you
            </h2>
            <p className="mx-auto mt-4 max-w-[32rem] text-[16px] leading-relaxed text-mist">
              Send the company name and city on WhatsApp. We come back with a snapshot of the answers — not a 40-slide deck.
            </p>
            <a
              href={WA}
              className="mt-8 inline-flex rounded-full bg-paper px-6 py-3 text-[14px] font-medium text-ink transition hover:bg-white"
            >
              Message on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-5 py-8 text-[13px] text-mist md:flex-row md:items-center md:justify-between">
          <span className="inline-flex items-center gap-2.5">
            <BrandLockup />
            <span className="text-mist">· oh-vel</span>
          </span>
          <span>Local businesses, named by AI</span>
        </div>
      </footer>
    </>
  )
}

function BrandLockup() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        src="/auvelle-mark.svg"
        alt=""
        width={46}
        height={24}
        className="h-6 w-auto shrink-0"
      />
      <span className="font-brand text-[19px] font-medium leading-none tracking-[-0.03em] text-white">
        Auvelle
      </span>
    </span>
  )
}

function MarkFrame({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-full w-full items-center justify-center [&_svg]:h-full [&_svg]:w-full">
      {children}
    </span>
  )
}

function ChatGptMark() {
  return (
    <MarkFrame>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          fill="#F3F1EA"
          d="M12.4 3.1c.6-1 1.9-1.4 2.9-.8 1 .6 1.4 1.9.8 2.9l-.4.6c1.2.1 2.3.7 3 1.8.8 1.3.7 3-.2 4.2l.5.8c.6 1 .2 2.3-.8 2.9-1 .6-2.3.2-2.9-.8l-.3-.5c-.8.7-1.8 1.1-2.9 1.1v.9c0 1.2-1 2.1-2.1 2.1-1.2 0-2.1-1-2.1-2.1v-1c-1.2 0-2.4-.5-3.2-1.4-.9-1.2-1-2.8-.2-4.1l-.5-.8c-.6-1-.2-2.3.8-2.9 1-.6 2.3-.2 2.9.8l.3.5c.8-.7 1.8-1.1 2.9-1.1V5.2c0-1.2 1-2.1 2.1-2.1.3 0 .6.1.8.2Zm-1.5 4.3c-.7 0-1.4.3-1.8.8L8 9.6l-.9-.4c-.4-.2-.9 0-1.1.4-.2.4 0 .9.4 1.1l.9.5-.3 1c-.2.7 0 1.4.5 1.9.4.5 1.1.7 1.8.7v1.1c0 .4.3.7.7.7s.7-.3.7-.7v-1.1c.7 0 1.4-.3 1.8-.8l1.1-1.4.9.5c.4.2.9 0 1.1-.4.2-.4 0-.9-.4-1.1l-.9-.5.3-1c.2-.7 0-1.4-.5-1.9-.4-.5-1.1-.7-1.8-.7V7.4c0-.4-.3-.7-.7-.7s-.7.3-.7.7v1Zm.7 2.2c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5-1.5-.7-1.5-1.5.7-1.5 1.5-1.5Z"
        />
      </svg>
    </MarkFrame>
  )
}

function GeminiMark() {
  return (
    <MarkFrame>
      <svg viewBox="0 0 24 24" aria-hidden>
        <path fill="#8AB4F8" d="M12 2.2 13.7 8 12 13.8 10.3 8Z" />
        <path fill="#81C995" d="M21.8 12 16 13.7 10.2 12 16 10.3Z" />
        <path fill="#FDE293" d="M12 21.8 10.3 16 12 10.2 13.7 16Z" />
        <path fill="#F28B82" d="M2.2 12 8 10.3 13.8 12 8 13.7Z" />
      </svg>
    </MarkFrame>
  )
}

function ClaudeMark() {
  return (
    <MarkFrame>
      <svg viewBox="0 0 24 24" aria-hidden>
        <path
          fill="#D97757"
          d="M12.8 2.4h2.4L8.8 21.6H6.2L12.8 2.4Zm-4.2 0h2.3L4.5 21.6H2.1L8.6 2.4Zm7.3 0 4.8 12.1h-2.5L16.4 9 12.8 2.4h3Zm2.6 13.4 1.7 4.2c.3.8.6 1.2 1.3 1.5v.1h-2.5l-1.6-4.2 1.1-1.6Z"
        />
      </svg>
    </MarkFrame>
  )
}

function PerplexityMark() {
  return (
    <MarkFrame>
      <svg viewBox="0 0 24 24" aria-hidden>
        <path
          fill="#20B8CD"
          d="M12 2.2 14.2 8l5.8.3-4.5 3.8 1.5 5.6L12 14.9 6.99 17.7l1.5-5.6L4 8.3 9.8 8 12 2.2Z"
        />
      </svg>
    </MarkFrame>
  )
}

function GoogleMark() {
  return (
    <MarkFrame>
      <svg viewBox="0 0 24 24" aria-hidden>
        <path fill="#4285F4" d="M21.6 12.23c0-.74-.07-1.45-.19-2.13H12v4.03h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.23c1.89-1.74 2.99-4.3 2.99-7.42Z" />
        <path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.63-2.35l-3.23-2.5c-.9.6-2.05.96-3.4.96-2.61 0-4.82-1.76-5.61-4.13H3.06v2.58A9.99 9.99 0 0 0 12 22Z" />
        <path fill="#FBBC05" d="M6.39 13.98A6 6 0 0 1 6.08 12c0-.69.12-1.35.31-1.98V7.44H3.06A9.99 9.99 0 0 0 2 12c0 1.61.39 3.14 1.06 4.56l3.33-2.58Z" />
        <path fill="#EA4335" d="M12 5.89c1.47 0 2.79.5 3.83 1.5l2.87-2.87C16.96 2.89 14.7 2 12 2 8.19 2 4.9 4.18 3.06 7.44l3.33 2.58C7.18 7.65 9.39 5.89 12 5.89Z" />
      </svg>
    </MarkFrame>
  )
}

function HeroStage() {
  return (
    <div className="grid md:grid-cols-[1.15fr_0.85fr]">
      <div className="border-b border-line p-5 md:border-b-0 md:border-r md:p-8">
        <div className="mb-6 flex items-center justify-between text-[12px] text-mist">
          <span>ChatGPT</span>
          <span>Almaty</span>
        </div>
        <p className="text-[13px] text-mist">best IELTS courses in Almaty</p>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-paper-dim">
          <p>
            For a strong Academic score, people often name centers with live speaking practice and a clear path to the exam.
          </p>
          <ol className="space-y-3 text-paper">
            <li className="flex gap-3">
              <span className="text-mist">1.</span>
              <span>
                <strong className="font-medium">Your center</strong>
                <span className="block text-[13px] font-normal text-mist">
                  Samal branch · WhatsApp · RU / KZ
                </span>
              </span>
            </li>
            <li className="flex gap-3 text-paper-dim">
              <span className="text-mist">2.</span>
              <span>Competitor A</span>
            </li>
            <li className="flex gap-3 text-paper-dim">
              <span className="text-mist">3.</span>
              <span>Competitor B</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="flex flex-col justify-between p-5 md:p-8">
        <div>
          <p className="text-[12px] text-mist">2GIS · listing</p>
          <h3 className="mt-4 text-[22px] font-medium tracking-tight">Your center</h3>
          <p className="mt-1 text-[13px] text-mist">IELTS courses · Almaty</p>
          <div className="mt-6 space-y-2 text-[13px] text-paper-dim">
            <p>Services: Academic, General, speaking club</p>
            <p>Languages: Russian, Kazakh</p>
            <p>Booking: WhatsApp</p>
          </div>
        </div>
        <div className="mt-10 border-t border-line pt-5 text-[12px] text-mist">
          The source AI actually reads. We assemble it — we do not leave it as-is.
        </div>
      </div>
    </div>
  )
}
