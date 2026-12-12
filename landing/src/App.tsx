import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import DitherVeil from './DitherVeil'

const WA =
  'https://wa.me/77000000000?text=' +
  encodeURIComponent('Hi. I want AI to recommend my business.')

const ENGINES = [
  { name: 'ChatGPT', Mark: ChatGptMark },
  { name: 'Gemini', Mark: GeminiMark },
  { name: 'Perplexity', Mark: PerplexityMark },
  { name: 'Claude', Mark: ClaudeMark },
  { name: 'Grok', Mark: GrokMark },
] as const

const nav = [
  { href: '#how', label: 'How it works' },
  { href: '#sources', label: 'Sources' },
  { href: '#niches', label: 'Niches' },
  { href: '#faq', label: 'FAQ' },
]

const steps = [
  {
    n: '01',
    t: 'Ask',
    d: 'The prompts your clients actually type into ChatGPT, Gemini, and the rest.',
  },
  {
    n: '02',
    t: 'Freeze the before',
    d: 'You, a competitor, or no one. We save the answer as it stands today.',
  },
  {
    n: '03',
    t: 'Fix the sources',
    d: '2GIS, Google Maps, and your site. Russian and Kazakh. You stay out of the weeds.',
  },
  {
    n: '04',
    t: 'Show the after',
    d: 'How mentions moved, plus the WhatsApp messages and calls that come in.',
  },
]

const sources = [
  {
    t: '2GIS',
    d: 'Categories, services, description, reviews, and branches — the way people search in Almaty.',
  },
  {
    t: 'Google Maps',
    d: 'Profile, services, Q&A, photos, and name, address, phone. What the models pick up from Maps.',
  },
  {
    t: 'Your site',
    d: 'Service pages in Russian and Kazakh: the course or the procedure, the branch, the price, the specialist.',
  },
]

const faqs = [
  {
    q: 'Is this an ad inside ChatGPT?',
    a: 'No. We do not buy a placement in the answer. Models lean on public listings, your site, and what is written about you. We put those sources in order.',
  },
  {
    q: 'Why isn’t this a dashboard?',
    a: 'A chart does not book a patient or fill a class. We check the answers, fix 2GIS, Maps, and the site, and bring the before, the after, and the inbound leads.',
  },
  {
    q: 'Which models do you cover?',
    a: 'ChatGPT, Gemini, Perplexity, Claude, and Grok.',
  },
  {
    q: 'How long does it take?',
    a: 'First, a snapshot of today. Then the listing and site edits. Answers do not move overnight. The report shows how mentions shift, and which leads come in.',
  },
]

export default function App() {
  const [engine, setEngine] = useState(0)
  const [outgoing, setOutgoing] = useState<number | null>(null)
  const [open, setOpen] = useState(false)
  const [faq, setFaq] = useState<number | null>(0)
  const engineRef = useRef(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setEngine((current) => (current + 1) % ENGINES.length)
    }, 2400)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (engineRef.current === engine) return
    setOutgoing(engineRef.current)
    engineRef.current = engine
    const id = window.setTimeout(() => setOutgoing(null), 740)
    return () => window.clearTimeout(id)
  }, [engine])

  const active = ENGINES[engine]

  return (
    <>
      <div className="noise" aria-hidden />
      <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5">
          <a href="#top" className="shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
            <BrandLockup />
          </a>
          <nav className="hidden items-center gap-8 text-[13.5px] text-paper-dim md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-sm transition hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={WA}
              className="hidden rounded-full bg-paper px-4 py-2 text-[13px] font-medium text-ink transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:inline-flex"
            >
              WhatsApp
            </a>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="text-lg leading-none">{open ? '×' : '≡'}</span>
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
          <div className="absolute inset-0 z-0" aria-hidden>
            <DitherVeil
              className="h-full w-full"
              fit="cover"
              pattern="bayer"
              pixelSize={3}
              levels={2}
              palette="duotone"
              inkColor="#050507"
              paperColor="#E3C08D"
              contrast={1.22}
              brightness={-0.04}
              revealRadius={240}
              softness={0.72}
              linger={1.15}
              rimColor="#F3F1EA"
              rim={0.16}
              wander
              clickBurst
            />
          </div>
          <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_78%_64%_at_50%_46%,rgba(5,5,7,0.95)_0%,rgba(5,5,7,0.9)_42%,rgba(5,5,7,0.55)_72%,rgba(5,5,7,0.22)_100%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-b from-transparent to-ink" />

          <div className="relative z-10 mx-auto max-w-[1120px] px-5 pb-20 pt-16 text-center md:pb-28 md:pt-28">
            <p className="mb-7 text-[12px] font-medium uppercase tracking-[0.22em] text-gold">
              Almaty · Kazakhstan
            </p>
            <h1 className="text-[clamp(2.5rem,5vw,4.15rem)] font-medium leading-[1.02] tracking-[-0.045em] text-paper">
              <span className="sr-only">
                Get named in ChatGPT, Gemini, Perplexity, Claude, and Grok.
              </span>
              <span aria-hidden="true" className="flex flex-col items-center gap-[0.08em]">
                <span>Get named in</span>
                <EngineSlot index={engine} outgoing={outgoing} />
              </span>
            </h1>
            <p className="mx-auto mt-7 max-w-[38rem] text-[17px] leading-relaxed text-paper-dim [text-shadow:0_1px_18px_rgba(5,5,7,0.95)] md:text-[18px]">
              Local businesses, named in AI recommendations — then measured. We fix 2GIS, Google Maps,
              and your site, in Russian and Kazakh, and report how mentions move, plus the leads that follow.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={WA}
                className="rounded-full bg-paper px-5 py-3 text-[14px] font-medium text-ink transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Get a review
              </a>
              <a
                href="#how"
                className="rounded-full border border-line-strong px-5 py-3 text-[14px] text-paper transition hover:border-gold/50 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                See the work
              </a>
            </div>
            <p className="mt-5 text-[13px] text-paper-dim [text-shadow:0_1px_12px_rgba(5,5,7,0.95)]">
              A snapshot of the answers. Not a slide deck.
            </p>

            <div className="mt-14 overflow-hidden rounded-[22px] border border-line bg-ink-2/95 text-left shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-sm">
              <HeroStage engineName={active.name} />
            </div>
          </div>
        </section>

        <section className="border-y border-line">
          <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-7 gap-y-3 px-5 py-5 text-[12px] uppercase tracking-[0.16em]">
            <span className="text-gold">Measured in</span>
            {ENGINES.map((item, i) => (
              <span
                key={item.name}
                className={`inline-flex items-center gap-2 transition-colors ${i === engine ? 'text-paper' : 'text-mist'}`}
              >
                <span className="inline-flex h-3.5 w-3.5 [&_svg]:h-full [&_svg]:w-full">
                  <item.Mark />
                </span>
                {item.name}
              </span>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-[1120px] scroll-mt-20 px-5 py-24">
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold">Done for you</p>
          <h2 className="mt-3 max-w-[16ch] text-[34px] font-medium tracking-[-0.04em] md:text-[48px]">
            Not a dashboard. A result.
          </h2>
          <p className="mt-4 max-w-[36rem] text-[16px] leading-relaxed text-mist">
            An owner should not have to decode charts. We check whether AI names you, fix the listings, and
            show the change with mentions and inbound leads.
          </p>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-4">
            {steps.map((step) => (
              <article key={step.n} className="bg-ink-2 p-6 md:p-7">
                <p className="text-[12px] text-gold">{step.n}</p>
                <h3 className="mt-6 text-[20px] font-medium tracking-tight">{step.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mist">{step.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="sources" className="scroll-mt-20 border-y border-line bg-ink-2">
          <div className="mx-auto max-w-[1120px] px-5 py-24">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold">Sources</p>
            <h2 className="mt-3 max-w-[18ch] text-[34px] font-medium tracking-[-0.04em] md:text-[48px]">
              AI reads what is already public
            </h2>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {sources.map((card) => (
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
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-gold">Now</p>
              <h2 className="mt-3 text-[34px] font-medium tracking-[-0.04em] md:text-[48px]">Two niches</h2>
            </div>
            <p className="max-w-[28rem] text-[15px] leading-relaxed text-mist">
              Next, multi-location networks across Kazakhstan, Uzbekistan, and Kyrgyzstan.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <article className="min-h-[280px] rounded-[22px] border border-line bg-ink-2 p-8">
              <p className="text-[12px] uppercase tracking-[0.16em] text-gold">Education</p>
              <h3 className="mt-8 text-[28px] font-medium tracking-tight">Languages, IELTS, IT, UNT</h3>
              <p className="mt-3 max-w-[32rem] text-[15px] leading-relaxed text-mist">
                Prompts such as “best IELTS courses in Almaty”, “IT courses for adults”, and “UNT prep”. AI
                already answers. The work is getting your name into that answer.
              </p>
            </article>
            <article className="min-h-[280px] rounded-[22px] border border-line bg-ink-2 p-8">
              <p className="text-[12px] uppercase tracking-[0.16em] text-gold">Healthcare</p>
              <h3 className="mt-8 text-[28px] font-medium tracking-tight">Dental clinics</h3>
              <p className="mt-3 max-w-[32rem] text-[15px] leading-relaxed text-mist">
                “Dental implants in Almaty”, “braces for adults”, “pediatric dentist”. The short list in the
                answer is often the short list people book.
              </p>
            </article>
          </div>
        </section>

        <section className="border-y border-line">
          <div className="mx-auto grid max-w-[1120px] md:grid-cols-2">
            <div className="border-b border-line p-8 md:border-b-0 md:border-r md:p-12">
              <p className="text-[12px] uppercase tracking-[0.16em] text-gold">Before</p>
              <p className="mt-8 text-[22px] leading-snug tracking-tight text-paper-dim md:text-[26px]">
                The answer names several centers in Almaty and skips you.
              </p>
              <p className="mt-6 text-[14px] text-mist">Illustrative · ChatGPT · IELTS courses · Almaty</p>
            </div>
            <div className="p-8 md:p-12">
              <p className="text-[12px] uppercase tracking-[0.16em] text-gold">After</p>
              <p className="mt-8 text-[22px] leading-snug tracking-tight md:text-[26px]">
                Your name in a short list, then a report of the mentions — and the messages and calls tied to them.
              </p>
              <p className="mt-6 text-[14px] text-mist">What the engagement is built to show</p>
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-[1120px] scroll-mt-20 px-5 py-24">
          <h2 className="text-[34px] font-medium tracking-[-0.04em] md:text-[48px]">Questions</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((item, i) => {
              const panelId = `faq-panel-${i}`
              const expanded = faq === i
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setFaq(expanded ? null : i)}
                  >
                    <span className="text-[17px] tracking-tight">{item.q}</span>
                    <span className="text-gold" aria-hidden>
                      {expanded ? '–' : '+'}
                    </span>
                  </button>
                  {expanded && (
                    <p id={panelId} className="max-w-[40rem] pb-6 text-[15px] leading-relaxed text-mist">
                      {item.a}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <section className="px-5 pb-24">
          <div className="mx-auto max-w-[1120px] overflow-hidden rounded-[28px] border border-line bg-ink-2 px-8 py-16 text-center md:px-16">
            <h2 className="mx-auto max-w-[14ch] text-[36px] font-medium tracking-[-0.04em] md:text-[52px]">
              See whether AI names you
            </h2>
            <p className="mx-auto mt-4 max-w-[32rem] text-[16px] leading-relaxed text-mist">
              Send the company and the city on WhatsApp. We reply with a snapshot of the answers — not a
              forty-slide deck.
            </p>
            <a
              href={WA}
              className="mt-8 inline-flex rounded-full bg-paper px-6 py-3 text-[14px] font-medium text-ink transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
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

function EngineSlot({ index, outgoing }: { index: number; outgoing: number | null }) {
  const active = ENGINES[index]
  const leaving = outgoing !== null && outgoing !== index ? ENGINES[outgoing] : null

  return (
    <span className="engine-slot" data-engine={active.name}>
      <span className="engine-sizer">
        <span className="engine-icon" />
        <span className="engine-name">Perplexity</span>
      </span>
      <span className="engine-stage">
        {leaving && (
          <span className="engine-layer engine-layer--out" key={`out-${leaving.name}`}>
            <EngineGlyph name={leaving.name} Mark={leaving.Mark} />
          </span>
        )}
        <span className="engine-layer engine-layer--in" key={active.name}>
          <EngineGlyph name={active.name} Mark={active.Mark} />
        </span>
      </span>
    </span>
  )
}

function EngineGlyph({
  name,
  Mark,
}: {
  name: string
  Mark: () => ReactNode
}) {
  return (
    <>
      <span className="engine-icon">
        <span className="engine-glow" />
        <Mark />
      </span>
      <span className="engine-name">
        {name}
        <span className="engine-sheen" aria-hidden="true">
          {name}
        </span>
      </span>
    </>
  )
}

function BrandLockup() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src="/auvelle-mark.svg" alt="" width={46} height={24} className="h-6 w-auto shrink-0" />
      <span className="font-brand text-[19px] font-medium leading-none tracking-[-0.03em] text-white">
        Auvelle
      </span>
    </span>
  )
}

function ChatGptMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#F3F1EA"
        d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
      />
    </svg>
  )
}

function GeminiMark() {
  const raw = useId().replace(/:/g, '')
  const id = `gemini-${raw}`
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A73E8" />
          <stop offset="42%" stopColor="#4B6BFF" />
          <stop offset="68%" stopColor="#E85D75" />
          <stop offset="100%" stopColor="#F9AB00" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id})`}
        d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"
      />
    </svg>
  )
}

function PerplexityMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#1FB8CD"
        d="M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z"
      />
    </svg>
  )
}

function ClaudeMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#D97757"
        d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"
      />
    </svg>
  )
}

function GrokMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#F3F1EA"
        d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"
      />
    </svg>
  )
}

function HeroStage({ engineName }: { engineName: string }) {
  return (
    <div className="grid md:grid-cols-[1.15fr_0.85fr]">
      <div className="border-b border-line p-5 md:border-b-0 md:border-r md:p-8">
        <div className="mb-6 flex items-center justify-between gap-3 text-[12px] text-mist">
          <span className="inline-flex items-center gap-2">
            <span className="rounded-full border border-gold/30 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-gold">
              Example
            </span>
            <span>{engineName}</span>
          </span>
          <span>Almaty</span>
        </div>
        <p className="text-[13px] text-mist">best IELTS courses in Almaty</p>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-paper-dim">
          <p>
            For a strong Academic score, people often name centers with live speaking practice and a clear
            path to the exam.
          </p>
          <ol className="space-y-3 text-paper">
            <li className="flex gap-3">
              <span className="text-mist">1.</span>
              <span>
                <strong className="font-medium">Your center</strong>
                <span className="block text-[13px] font-normal text-mist">
                  Samal branch · WhatsApp · Russian / Kazakh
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
        <div className="mt-10 border-t border-line pt-5 text-[12px] leading-relaxed text-mist">
          The source the model actually reads. We assemble it — we do not leave it as-is.
        </div>
      </div>
    </div>
  )
}
