import { useEffect, useRef, useState } from 'react'
import { Dobra } from './components/Dobra'
import { useMouseVars } from './components/util'
import { NAV } from './data/site'
import { Hero } from './sections/Hero'
import { Service } from './sections/Service'
import { Work } from './sections/Work'
import { Process } from './sections/Process'
import { Faq } from './sections/Faq'
import { Contact } from './sections/Contact'

function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const on = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const h = document.documentElement
        const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)
        bar.current?.style.setProperty('--p', p.toFixed(4))
        document.body.classList.toggle('scrolled', h.scrollTop > 40)
        let cur = ''
        for (const n of [...NAV, { href: '#orcamento' }]) {
          const sec = document.querySelector(n.href)
          if (sec && sec.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = n.href
        }
        setActive(cur)
        raf = 0
      })
    }
    window.addEventListener('scroll', on, { passive: true })
    on()
    return () => window.removeEventListener('scroll', on)
  }, [])

  // trava a rolagem com o menu aberto e fecha com Esc
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <a className="nav__brand" href="#inicio" aria-label="Tailon Felippe Vieira, início">
        <span className="nav__mark" aria-hidden>
          <svg viewBox="0 0 40 48">
            <path d="M4 2 H26 L36 12 V46 H4 Z" />
            <path d="M26 2 V12 H36 Z" />
          </svg>
        </span>
        <span className="nav__name">
          tailon<b>felippe</b>vieira
        </span>
      </a>
      <button className="nav__toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        <span className="sr-only">Menu</span>
        <i />
        <i />
      </button>
      <nav id="nav-links" className="nav__links" aria-label="Principal" onClick={() => setOpen(false)}>
        <span className="nav__buddy" aria-hidden>
          <Dobra mood="happy" pose="wave" still />
        </span>
        {NAV.map((n) => (
          <a
            key={n.href}
            href={n.href}
            className={active === n.href ? 'is-current' : ''}
            aria-current={active === n.href ? 'true' : undefined}
          >
            {n.label}
          </a>
        ))}
        <a href="#orcamento" className={`nav__quote ${active === '#orcamento' ? 'is-current' : ''}`}>
          Orçamento
        </a>
      </nav>
      <div className="nav__ruler" ref={bar} aria-hidden />
    </header>
  )
}

export default function App() {
  useMouseVars()
  // revela elementos quando entram na tela
  useEffect(() => {
    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const soft = motion
      ? document.querySelectorAll<HTMLElement>(
          '.svc__title, .svc__about, .svc__reasons li, .svc__features, .svc__included, .work__head, .work__item, .proc__title, .faq__side, .faq__list, .contact__title, .contact__action',
        )
      : []
    soft.forEach((el) => el.classList.add('rv'))
    document.documentElement.classList.toggle('reveal-ready', motion)
    const els = document.querySelectorAll<HTMLElement>('.rv, .svc__sign, .proc__steps')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -12% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Service />
        <Work />
        <Process />
        <Faq />
        <Contact />
      </main>
    </>
  )
}
