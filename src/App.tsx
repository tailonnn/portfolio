import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Dobra, type Mood, type Pose } from './components/Dobra'
import { prefersReducedMotion, useMouseVars } from './components/util'
import { NAV, WHATSAPP_URL } from './data/site'
import { Hero } from './sections/Hero'
import { Transformation } from './sections/Transformation'
import { About } from './sections/About'
import { Why } from './sections/Why'
import { Services } from './sections/Services'
import { Portfolio } from './sections/Portfolio'
import { Plan } from './sections/Plan'
import { Process } from './sections/Process'
import { Faq } from './sections/Faq'
import { Final } from './sections/Final'

gsap.registerPlugin(ScrollTrigger)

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
        // seção atual: a última âncora do menu que já passou de 40% da tela
        let cur = ''
        for (const n of NAV) {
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
            <path d="M4 2 H26 L36 12 V46 H4 Z" fill="var(--tang)" />
            <path d="M26 2 V12 H36 Z" fill="var(--tang-deep)" />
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
          <span className="nav__buddy-say">Pra onde vamos?</span>
        </span>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className={active === n.href ? 'is-current' : ''} aria-current={active === n.href ? 'true' : undefined}>
            {n.label}
          </a>
        ))}
        <a className="nav__cta" href={WHATSAPP_URL} target="_blank" rel="noopener">
          WhatsApp
          <small>(47) 99147-7267</small>
        </a>
      </nav>
      <div className="nav__ruler" ref={bar} aria-hidden />
    </header>
  )
}

// O Dobra caminha pela base da tela enquanto a página rola: vai e volta,
// vira para o lado em que anda, mexe as pernas e muda de humor por seção.
const MOODS: Record<string, { mood: Mood; pose: Pose; say?: string }> = {
  wave: { mood: 'happy', pose: 'wave', say: 'Prazer, eu sou o Dobra.' },
  think: { mood: 'think', pose: 'idle', say: 'Faz sentido, né?' },
  point: { mood: 'neutral', pose: 'point', say: 'Passe o mouse nos itens.' },
  wink: { mood: 'wink', pose: 'point', say: 'Clique em “Ver projeto”.' },
}

function Walker() {
  const [state, setState] = useState<string>('hide')
  const el = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const secs = document.querySelectorAll<HTMLElement>('[data-mood]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setState((e.target as HTMLElement).dataset.mood || 'hide')
        })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    secs.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const node = el.current
    if (!node || prefersReducedMotion()) return
    let raf = 0
    let lastX = 0
    const place = () => {
      raf = 0
      const h = document.documentElement
      const y = h.scrollTop
      const W = window.innerWidth
      const size = node.offsetWidth
      const span = Math.max(0, W - size - 36)
      // cada 1,6 tela de rolagem = uma travessia completa
      const t = y / (window.innerHeight * 1.6)
      const tri = Math.abs(((t % 2) + 2) % 2 - 1) // 1 → 0 → 1 (vai e volta)
      const x = 18 + span * (1 - tri)
      const dir = x >= lastX ? 1 : -1
      lastX = x
      node.style.setProperty('--wx', `${x.toFixed(1)}px`)
      node.style.setProperty('--wd', String(dir))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(place)
    }
    place()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])

  const m = MOODS[state]
  return (
    <a
      ref={el}
      className={`walker walker--${state} ${m ? 'is-on' : ''}`}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
      tabIndex={m ? 0 : -1}
    >
      {m?.say && (
        <span className="walker__say" key={state}>
          {m.say}
        </span>
      )}
      <span className="walker__body">
        <Dobra mood={m?.mood ?? 'neutral'} pose={m?.pose ?? 'idle'} walk />
      </span>
    </a>
  )
}

/** Marca o <html> com .is-scrolling enquanto a página rola (pernas do Dobra). */
function useScrolling() {
  useEffect(() => {
    const h = document.documentElement
    let t = 0
    const on = () => {
      h.classList.add('is-scrolling')
      window.clearTimeout(t)
      t = window.setTimeout(() => h.classList.remove('is-scrolling'), 160)
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
}

export default function App() {
  useMouseVars()
  useScrolling()

  // revelações de texto sincronizadas com a rolagem
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          yPercent: 40,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
      // títulos da hero entram linha por linha
      gsap.from('.hero__line', { yPercent: 50, autoAlpha: 0, duration: 1.1, ease: 'power4.out', stagger: 0.09, delay: 0.1 })
      gsap.from('.hero__world > *', { autoAlpha: 0, y: 40, duration: 0.9, stagger: 0.07, delay: 0.4, ease: 'power3.out' })
      // traços feitos à mão se desenham quando entram na tela
      gsap.utils.toArray<SVGPathElement>('.hero__scribble path, .about__sign path, .why__circle path').forEach((path, i) => {
        path.setAttribute('pathLength', '1')
        gsap.fromTo(
          path,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 0.9,
            delay: path.closest('.hero') ? 1 + i * 0.25 : i % 2 ? 0.3 : 0,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: path.closest('svg'), start: 'top 85%', once: true },
          },
        )
      })
      // o Dobra da hero dá um pulo e sai de cena quando a página começa a rolar
      gsap.to('.hero__mascot .dobra', {
        keyframes: [
          { yPercent: -28, rotation: -6, duration: 0.5 },
          { yPercent: 40, rotation: 10, autoAlpha: 0, duration: 0.5 },
        ],
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: 0.4 },
      })
      // no plano, ele escala até sentar em cima do preço
      gsap.fromTo(
        '.plan__sit',
        { yPercent: 160, xPercent: -60, rotation: 24, autoAlpha: 0 },
        {
          yPercent: 0,
          xPercent: 0,
          rotation: 0,
          autoAlpha: 1,
          ease: 'back.out(1.6)',
          scrollTrigger: { trigger: '.plan__sheet', start: 'top 85%', end: 'top 35%', scrub: 0.5 },
        },
      )
      // no final, os blocos se assentam no grid e o Dobra pousa na página pronta
      gsap.from('.final__blocks i', {
        x: () => gsap.utils.random(-260, 260),
        y: () => gsap.utils.random(-220, 120),
        rotation: () => gsap.utils.random(-70, 70),
        autoAlpha: 0,
        stagger: { each: 0.03, from: 'random' },
        ease: 'power2.out',
        scrollTrigger: { trigger: '.final', start: 'top 85%', end: 'top 20%', scrub: 0.6 },
      })
      gsap.from('.final__mascot', {
        y: -260,
        rotation: -16,
        ease: 'bounce.out',
        scrollTrigger: { trigger: '.final', start: 'top 60%', end: 'top 5%', scrub: 0.5 },
      })
    })
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => {
      ctx.revert()
      window.clearTimeout(t)
    }
  }, [])

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Transformation />
        <About />
        <Why />
        <Services />
        <Portfolio />
        <Plan />
        <Process />
        <Faq />
        <Final />
      </main>
      <Walker />
    </>
  )
}
