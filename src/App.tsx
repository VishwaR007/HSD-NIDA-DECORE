import { useContext, useEffect, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { business, languages, whatsapp } from './content.ts'
import type { Lang } from './content.ts'
import { images } from './images.ts'
import type { ImageName } from './images.ts'
import { LangContext, useText } from './language.ts'
import { useReveal } from './useReveal.ts'

const tel = `tel:${business.phoneIntl}`

function Photo({ name, alt, sizes, eager }: { name: ImageName; alt: string; sizes: string; eager?: boolean }) {
  const { w, h, widths } = images[name]
  return (
    <img
      src={`/images/${name}-${widths[widths.length - 1]}.webp`}
      srcSet={widths.map((x) => `/images/${name}-${x}.webp ${x}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? undefined : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
    />
  )
}

/** The client's arch monogram, redrawn as a vector. */
function Mark() {
  return (
    <svg className="mark" viewBox="0 0 546 580" aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6ecc0" />
          <stop offset=".35" stopColor="#cfa92f" />
          <stop offset=".7" stopColor="#a98518" />
          <stop offset="1" stopColor="#dcbb4a" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#gold)" strokeWidth="44">
        <path d="M430 463H512V266A239 239 0 0 0 34 266V463H300" />
        <path d="M139 562V245L420 545V275" />
      </g>
      <circle cx="420" cy="222" r="23" fill="#d8b43a" />
    </svg>
  )
}

function NavLinks() {
  const { nav } = useText()
  return (
    <>
        <a href="#services">{nav.services}</a>
        <a href="#work">{nav.work}</a>
        <a href="#process">{nav.process}</a>
        <a href="#contact">{nav.contact}</a>
    </>
  )
}

function LangSwitch() {
  const lang = useContext(LangContext)
  return (
    <div className="langs">
      <a href={languages.en} lang="en" hrefLang="en" aria-current={lang === 'en' ? 'true' : undefined}>
        English
      </a>
      <a href={languages.kn} lang="kn" hrefLang="kn" aria-current={lang === 'kn' ? 'true' : undefined}>
        ಕನ್ನಡ
      </a>
    </div>
  )
}

function Header() {
  const t = useText()
  return (
    <header className="top">
      <a className="brand" href="#home" aria-label={t.home}>
        <Mark />
        <span>
          <b>NIDA</b>
          <small>DECORE</small>
        </span>
      </a>
      <nav aria-label={t.nav.label}>
        <NavLinks />
      </nav>
      <LangSwitch />
      <a className="btn gold" href={tel}>
        {t.call} {business.phone}
      </a>
    </header>
  )
}

function Hero() {
  const { hero } = useText()
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="kn" lang="kn">
          {business.nameKn}
        </p>
        <h1>{hero.title}</h1>
        <p className="lead">{hero.text}</p>
        <div className="actions">
          <a className="btn gold" href={whatsapp(hero.message)} target="_blank" rel="noopener">
            {hero.send}
          </a>
          <a className="btn line" href="#work">
            {hero.see}
          </a>
        </div>
      </div>
      <div className="arches">
        <div className="arch big">
          <Photo
            eager
            name="willow-wallpaper-under-stairs"
            alt={hero.bigAlt}
            sizes="(max-width: 900px) 60vw, 440px"
          />
        </div>
        <div className="arch small">
          <Photo
            eager
            name="entrance-tree-relief-wall"
            alt={hero.smallAlt}
            sizes="(max-width: 900px) 38vw, 280px"
          />
        </div>
      </div>
    </section>
  )
}

function Services() {
  const { services, servicesHead } = useText()
  return (
    <section className="band services" id="services">
      <div className="head">
        <h2>{servicesHead.title}</h2>
        <p>{servicesHead.text}</p>
      </div>
      <div className="service-grid">
        {services.map((s) => (
          <article key={s.title}>
            <Photo name={s.image} alt={s.alt} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 700px" />
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
      <p className="note">{servicesHead.note}</p>
    </section>
  )
}

function Install() {
  const { install } = useText()
  return (
    <section className="band install">
      <div className="arch film">
        <video
          controls
          muted
          playsInline
          preload="none"
          poster="/images/nandi-mural-installation.webp"
          width="478"
          height="850"
          aria-label={install.video}
        >
          <source src="/video/nandi-mural-installation.mp4" type="video/mp4" />
        </video>
      </div>
      <div>
        <h2>{install.title}</h2>
        <p className="lead">{install.lead}</p>
        <p>{install.text}</p>
        <a
          className="btn dark"
          href={whatsapp(install.message)}
          target="_blank"
          rel="noopener"
        >
          {install.button}
        </a>
      </div>
    </section>
  )
}

function Work() {
  const { work, workHead } = useText()
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  const move = (by: number) => setOpen((i) => (i === null ? i : (i + by + work.length) % work.length))

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal()
  }, [open])

  return (
    <section className="band work" id="work">
      <div className="head">
        <h2>{workHead.title}</h2>
        <p>
          {workHead.text}{' '}
          <a href={business.instagram} target="_blank" rel="noopener">
            {workHead.more}
          </a>
        </p>
      </div>
      <div className="gallery">
        {work.map((w, i) => (
          <button type="button" key={w.image} onClick={() => setOpen(i)} aria-label={`${workHead.enlarge} ${w.caption}`}>
            <Photo name={w.image} alt={w.caption} sizes="(max-width: 600px) 46vw, 400px" />
            <span>{w.caption}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={workHead.viewer}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        {open !== null && (
          <figure>
            <Photo key={open} name={work[open].image} alt={work[open].caption} sizes="92vw" />
            <figcaption aria-live="polite">{work[open].caption}</figcaption>
            <div className="viewer-nav">
              <button type="button" onClick={() => move(-1)}>
                {workHead.previous}
              </button>
              <button type="button" onClick={() => move(1)}>
                {workHead.next}
              </button>
              <button type="button" onClick={() => dialog.current?.close()}>
                {workHead.close}
              </button>
            </div>
          </figure>
        )}
      </dialog>
    </section>
  )
}

function Desk() {
  const { desk } = useText()
  return (
    <section className="band desk">
      <div className="head">
        <h2>{desk.title}</h2>
        <p>{desk.text}</p>
      </div>
      <div className="desk-grid">
        <figure>
          <Photo name="desk-before" alt={desk.beforeAlt} sizes="(max-width: 800px) 46vw, 400px" />
          <figcaption>{desk.before}</figcaption>
        </figure>
        <figure>
          <Photo name="desk-wrapped" alt={desk.wrappedAlt} sizes="(max-width: 800px) 46vw, 400px" />
          <figcaption>{desk.wrapped}</figcaption>
        </figure>
        <figure>
          <Photo name="desk-after" alt={desk.afterAlt} sizes="(max-width: 800px) 92vw, 820px" />
          <figcaption>{desk.after}</figcaption>
        </figure>
      </div>
    </section>
  )
}

function Process() {
  const { steps, stepsTitle, faqs, faqsTitle } = useText()
  return (
    <section className="band process" id="process">
      <div>
        <h2>{stepsTitle}</h2>
        <ol>
          {steps.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h2>{faqsTitle}</h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const { contact, services } = useText()
  const send = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = (k: string) => String(f.get(k) ?? '').trim()
    const lines = [
      contact.greeting(get('name')),
      `${contact.needed}: ${get('service')}`,
      get('place') && `${contact.from}: ${get('place')}`,
      get('details'),
    ]
    window.open(whatsapp(lines.filter(Boolean).join('\n')), '_blank', 'noopener')
  }

  return (
    <section className="band contact" id="contact">
      <div>
        <h2>{contact.title}</h2>
        <a className="phone" href={tel}>
          {business.phone}
        </a>
        <address>
          {contact.address[0]}
          <br />
          {contact.address[1]}
        </address>
        <p className="links">
          <a href={business.map} target="_blank" rel="noopener">
            {contact.map}
          </a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <a href={business.instagram} target="_blank" rel="noopener">
            Instagram: nidadecore
          </a>
        </p>
      </div>
      <form onSubmit={send}>
        <label>
          {contact.name}
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          {contact.place}
          <input name="place" autoComplete="address-level2" />
        </label>
        <label className="wide">
          {contact.service}
          <select name="service">
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
            <option>{contact.other}</option>
          </select>
        </label>
        <label className="wide">
          {contact.details}
          <textarea name="details" rows={4} placeholder={contact.example} />
        </label>
        <button className="btn gold wide" type="submit">
          {contact.submit}
        </button>
        <p className="wide">{contact.note}</p>
      </form>
    </section>
  )
}

function Page() {
  const t = useText()
  useReveal()
  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Install />
        <Work />
        <Desk />
        <Process />
        <Contact />
      </main>
      <footer>
        <Mark />
        <p>
          <b>Nida Decore</b>
          <br />
          {t.tagline}
        </p>
        <nav aria-label={t.nav.footer}>
          <NavLinks />
        </nav>
        <LangSwitch />
      </footer>
      <div className="callbar">
        <a href={tel}>{t.call}</a>
        <a href={whatsapp(t.hero.message)} target="_blank" rel="noopener">
          WhatsApp
        </a>
      </div>
    </>
  )
}

export default function App({ lang }: { lang: Lang }) {
  return (
    <LangContext value={lang}>
      <Page />
    </LangContext>
  )
}
