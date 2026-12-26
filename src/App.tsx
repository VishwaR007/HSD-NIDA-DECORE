import { useContext, useEffect, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { business, languages, whatsapp } from './content.ts'
import type { Lang } from './content.ts'
import { HeroArches } from './HeroArches.tsx'
import { images } from './images.ts'
import type { ImageName } from './images.ts'
import { LangContext, useText } from './language.ts'
import { Photo } from './Photo.tsx'
import { useAutoRow } from './useAutoRow.ts'
import { useReveal } from './useReveal.ts'

const tel = `tel:${business.phoneIntl}`

/** The arch monogram, cut out of the client's logo (src/assets/logo-images/logo 2.jpeg). */
function Mark() {
  return <img className="mark" src="/images/nida-decore-mark.webp" width={180} height={192} alt="" loading="lazy" />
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
  const menu = useRef<HTMLElement>(null)
  return (
    <header className="top">
      <a className="brand" href="#home" aria-label={t.home}>
        {/* the emblem and lettering of the client's logo, set side by side: stacked, they would be too small to read here */}
        <img src="/images/nida-decore-logo-wide.webp" width={700} height={208} alt="Nida Decore" />
      </a>
      {/* a plain row on wide screens; on narrow ones the menu button opens it as a popover */}
      <nav id="menu" popover="auto" ref={menu} aria-label={t.nav.label} onClick={() => menu.current?.hidePopover?.()}>
        <NavLinks />
      </nav>
      <LangSwitch />
      <a className="btn gold" href={tel}>
        {t.call} {business.phone}
      </a>
      <button type="button" className="menu" popoverTarget="menu" aria-label={t.nav.menu}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" />
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>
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
      <HeroArches />
    </section>
  )
}

/** Cards are 76vw wide (at most 380px) and a little taller, so a wide picture needs a file wider than its card to stay sharp. */
const cardSizes = (name: ImageName) => {
  const vw = Math.round(Math.max(76, (84 * images[name].w) / images[name].h))
  return `(max-width: 500px) ${vw}vw, ${vw * 5}px`
}

function Services() {
  const { services, servicesHead, workHead } = useText()
  const { row, go, isShown } = useAutoRow<HTMLDivElement>()
  return (
    <section className="band services" id="services">
      <div className="head">
        <h2>{servicesHead.title}</h2>
        <p>{servicesHead.text}</p>
      </div>
      <div className="service-grid" ref={row}>
        {services.map((s) => (
          <article key={s.title}>
            <Photo name={s.image} alt={s.alt} sizes={cardSizes(s.image)} />
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
      <div className="row-nav">
        <div aria-hidden="true">
          {services.map((s, i) => (
            <i key={s.title} className={isShown(i) ? 'on' : undefined} />
          ))}
        </div>
        <button type="button" aria-label={workHead.previous} onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" aria-label={workHead.next} onClick={() => go(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <p className="note">{servicesHead.note}</p>
    </section>
  )
}

function Range() {
  const { range } = useText()
  return (
    <section className="band range">
      <div className="head">
        <h2>{range.title}</h2>
        <p>{range.text}</p>
      </div>
      <div className="range-grid">
        {range.groups.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Art() {
  const { art } = useText()
  return (
    <section className="band art">
      <div className="head">
        <h2>{art.title}</h2>
        <p>{art.text}</p>
      </div>
      <div className="art-grid">
        {art.photos.map((p) => (
          <figure key={p.image}>
            <Photo name={p.image} alt={p.caption} sizes="(max-width: 600px) 92vw, 700px" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="note">{art.note}</p>
      <a className="btn gold" href={whatsapp(art.message)} target="_blank" rel="noopener">
        {art.button}
      </a>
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
  const touchX = useRef<number | null>(null)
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
        onTouchStart={(e) => {
          touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null
        }}
        onTouchEnd={(e) => {
          const by = touchX.current === null ? 0 : e.changedTouches[0].clientX - touchX.current
          touchX.current = null
          if (Math.abs(by) > 50) move(by < 0 ? 1 : -1)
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

function Owner() {
  const { owner, hero, call } = useText()
  return (
    <section className="band owner">
      <h2>{owner.title}</h2>
      <div className="arch film">
        <Photo name="nida-decore-owner" alt={owner.alt} sizes="(max-width: 800px) 250px, 360px" />
      </div>
      <div>
        <div>
          <h3>{owner.name}</h3>
          <p>{owner.role}</p>
        </div>
        <p className="lead">{owner.text}</p>
        <div className="actions">
          <a className="btn dark" href={tel}>
            {call} {business.phone}
          </a>
          <a className="btn line" href={whatsapp(hero.message)} target="_blank" rel="noopener">
            {hero.send}
          </a>
        </div>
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
            {contact.more.map((title) => (
              <option key={title}>{title}</option>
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
        <Range />
        <Art />
        <Install />
        <Work />
        <Desk />
        <Process />
        <Owner />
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
        <a href={tel}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z" />
          </svg>
          {t.call}
        </a>
        <a href={whatsapp(t.hero.message)} target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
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
