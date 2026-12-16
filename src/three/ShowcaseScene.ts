// ---------------------------------------------------------------
// Cena 3D da abertura: uma pequena galeria flutuante com as
// prévias reais publicadas (Cedro, Lumi e Plume). Três janelas de navegador em
// profundidade e um celular mostrando a versão móvel.
// Movimento: entrada em cascata, flutuação lenta, paralaxe pelo
// mouse e um leve afastamento quando a abertura sai da tela.
// ---------------------------------------------------------------
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import cedro from '../assets/hero/cedro.webp'
import lumi from '../assets/hero/lumi.webp'
import plume from '../assets/hero/plume.webp'
import cedroM from '../assets/hero/cedro-m.webp'
import lumiM from '../assets/hero/lumi-m.webp'
import plumeM from '../assets/hero/plume-m.webp'

export type SceneHandle = {
  setProgress: (p: number) => void
  setPointer: (x: number, y: number) => void
  setActive: (on: boolean) => void
  destroy: () => void
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4)
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// rodízio: a cada CYCLE segundos as janelas trocam de lugar (fundo → meio → frente)
const CYCLE_START = 4.5
const CYCLE = 6.5
const MOVE = 1.9

// plano com cantos arredondados e UV de 0 a 1 (para a tela)
function roundedPlane(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  const g = new THREE.ShapeGeometry(s, 8)
  const uv = g.attributes.uv as THREE.BufferAttribute
  const pos = g.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) - x) / w, (pos.getY(i) - y) / h)
  return g
}

// sombra suave desenhada uma vez num canvas
function softShadowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  g.filter = 'blur(14px)'
  g.fillStyle = 'rgba(0,0,0,1)'
  g.fillRect(26, 26, 76, 76)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// brilho de vidro que desliza pela tela conforme o mouse
function sheenTexture() {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 16
  const g = c.getContext('2d')!
  const gr = g.createLinearGradient(0, 0, 256, 0)
  gr.addColorStop(0, 'rgba(255,255,255,0)')
  gr.addColorStop(0.42, 'rgba(255,255,255,0)')
  gr.addColorStop(0.5, 'rgba(255,255,255,1)')
  gr.addColorStop(0.62, 'rgba(255,255,255,0)')
  gr.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = gr
  g.fillRect(0, 0, 256, 16)
  const t = new THREE.CanvasTexture(c)
  t.wrapS = THREE.ClampToEdgeWrapping
  return t
}

type Item = {
  obj: THREE.Group
  home: THREE.Vector3
  rot: THREE.Euler
  depth: number
  delay: number
  phase: number
  sheen: THREE.Mesh
  /** janelas: índice no rodízio; o celular não tem */
  lane?: number
}

export function createShowcaseScene(canvas: HTMLCanvasElement, opts: { still?: boolean } = {}): SceneHandle {
  const still = !!opts.still
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  const mobile = window.matchMedia('(max-width: 760px)').matches
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 2 : 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.8

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100)
  camera.position.set(0, 0, 14)

  const key = new THREE.DirectionalLight(0xffffff, 1.4)
  key.position.set(-5, 6, 8)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0xffffff, 1)
  rim.position.set(6, -2, -5)
  scene.add(rim)

  const loader = new THREE.TextureLoader()
  const aniso = renderer.capabilities.getMaxAnisotropy()
  const tex = (url: string) => {
    const t = loader.load(url, () => (still ? render() : (dirty = true)))
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = aniso
    return t
  }

  const M = {
    frame: new THREE.MeshPhysicalMaterial({ color: 0x050505, metalness: 0.6, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
    dot: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    dotGreen: new THREE.MeshBasicMaterial({ color: 0xc6ff00 }),
    shadow: new THREE.MeshBasicMaterial({ map: softShadowTexture(), transparent: true, opacity: 0.55, depthWrite: false }),
  }
  const sheenMap = sheenTexture()
  const screens: THREE.Material[] = []
  const geos: THREE.BufferGeometry[] = []
  const keep = <G extends THREE.BufferGeometry>(g: G) => (geos.push(g), g)

  const root = new THREE.Group()
  scene.add(root)
  const items: Item[] = []

  const makeSheen = (w: number, h: number, r: number) => {
    const m = new THREE.MeshBasicMaterial({
      map: sheenMap,
      transparent: true,
      opacity: 0.07,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    screens.push(m)
    return new THREE.Mesh(keep(roundedPlane(w, h, r)), m)
  }

  // janela de navegador: moldura de grafite, barra com três pontos e a página
  function browser(url: string) {
    const W = 4
    const H = 2.5
    const bar = 0.2
    const g = new THREE.Group()
    const body = new THREE.Mesh(keep(new RoundedBoxGeometry(W + 0.08, H + bar + 0.08, 0.07, 3, 0.06)), M.frame)
    g.add(body)
    const sm = new THREE.MeshBasicMaterial({ map: tex(url), toneMapped: false })
    screens.push(sm)
    const screen = new THREE.Mesh(keep(roundedPlane(W, H, 0.04)), sm)
    screen.position.set(0, -bar / 2, 0.037)
    g.add(screen)
    const dg = keep(new THREE.CircleGeometry(0.035, 16))
    for (let i = 0; i < 3; i++) {
      const d = new THREE.Mesh(dg, i === 2 ? M.dotGreen : M.dot)
      d.position.set(-W / 2 + 0.14 + i * 0.11, H / 2 - bar / 2 + 0.04, 0.037)
      g.add(d)
    }
    const sheen = makeSheen(W, H, 0.04)
    sheen.position.copy(screen.position).setZ(0.039)
    g.add(sheen)
    const sh = new THREE.Mesh(keep(new THREE.PlaneGeometry(W * 1.55, (H + bar) * 1.6)), M.shadow)
    sh.position.set(0.12, -0.3, -0.12)
    g.add(sh)
    return { g, sheen }
  }

  // celular: mesma moldura dos celulares da seção Trabalhos (aro preto fino,
  // filete claro de 14% por fora, cantos arredondados, sem notch)
  function phone(url: string) {
    const SW = 0.96 // tela
    const SH = (SW * 19) / 9
    const SR = 0.115 // raio da tela (18px num celular de ~150px)
    const RING = 0.032 // aro preto (5px)
    const LINE = 0.0065 // filete claro (1px)
    const g = new THREE.Group()
    const black = new THREE.MeshBasicMaterial({ color: 0x000000 })
    const body = new THREE.Mesh(keep(new RoundedBoxGeometry(SW + RING * 2, SH + RING * 2, 0.06, 4, SR + RING - 0.01)), black)
    g.add(body)
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, depthWrite: false })
    const line = new THREE.Mesh(keep(roundedPlane(SW + (RING + LINE) * 2, SH + (RING + LINE) * 2, SR + RING + LINE)), lineMat)
    line.position.z = 0.031
    g.add(line)
    const ring = new THREE.Mesh(keep(roundedPlane(SW + RING * 2, SH + RING * 2, SR + RING)), black)
    ring.position.z = 0.032
    g.add(ring)
    const sm = new THREE.MeshBasicMaterial({ map: tex(url), toneMapped: false })
    screens.push(sm)
    const screen = new THREE.Mesh(keep(roundedPlane(SW, SH, SR)), sm)
    screen.position.z = 0.033
    g.add(screen)
    const sheen = makeSheen(SW, SH, SR)
    sheen.position.z = 0.034
    g.add(sheen)
    const sh = new THREE.Mesh(keep(new THREE.PlaneGeometry(SW * 2.1, SH * 1.6)), M.shadow)
    sh.position.set(0.1, -0.22, -0.1)
    g.add(sh)
    return { g, sheen, screen: sm }
  }

  const add = (
    made: { g: THREE.Group; sheen: THREE.Mesh },
    x: number,
    y: number,
    z: number,
    ry: number,
    delay: number,
    lane?: number,
  ) => {
    root.add(made.g)
    items.push({
      obj: made.g,
      home: new THREE.Vector3(x, y, z),
      rot: new THREE.Euler(0, ry, 0),
      depth: z,
      delay,
      phase: items.length * 1.7,
      sheen: made.sheen,
      lane,
    })
  }

  // composição: do fundo para a frente
  // lugares das janelas: fundo, meio e frente
  const SLOTS = [new THREE.Vector3(1.75, 1.45, -2.9), new THREE.Vector3(-1.15, 0.85, -1.5), new THREE.Vector3(0.6, -0.55, 0)]
  const SITES = [lumi, cedro, plume]
  const phoneTex = [lumiM, cedroM, plumeM].map((u) => (u === plumeM ? null : tex(u)))
  SITES.forEach((url, i) => add(browser(url), SLOTS[i].x, SLOTS[i].y, SLOTS[i].z, 0, i * 0.12, i))
  const ph = phone(plumeM)
  phoneTex[2] = ph.screen.map
  add(ph, -1.75, -1.2, 1.1, 0.1, 0.42)
  let phoneSite = 2

  // estado
  let target = 0
  let prog = 0
  let tx = 0
  let ty = 0
  let px = 0
  let py = 0
  let active = true
  let raf = 0
  let baseX = 0
  let baseY = 0
  let turn = -0.38
  let dirty = true
  const start = performance.now()
  let last = start

  const layout = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    // em telas estreitas o CSS empilha texto e cena: aí a composição fica centralizada
    const narrow = getComputedStyle(canvas.parentElement!).position !== 'absolute'
    const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const visW = visH * camera.aspect
    // a composição ocupa ~7,2 x 5,4 unidades
    const s = narrow ? Math.min(visW / 7.5, visH / 5.3) : Math.min((visW * 0.58) / 7.6, (visH * 0.82) / 5.4)
    root.scale.setScalar(s)
    // o centro visual da composição fica ~0,5 à direita da origem
    baseX = narrow ? -0.4 * s : visW * 0.215 - 0.45 * s
    turn = narrow ? -0.2 : -0.38
    baseY = narrow ? 0 : -visH * 0.02
    dirty = true
    if (still) render()
  }

  function render() {
    renderer.render(scene, camera)
  }

  function frame(now: number) {
    raf = active && !still ? requestAnimationFrame(frame) : 0
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const t = (now - start) / 1000
    const k = 1 - Math.pow(0.001, dt) // amortecimento independente do fps
    prog += (target - prog) * Math.min(1, k * 1.6)
    px += (tx - px) * k * 0.9
    py += (ty - py) * k * 0.9
    // só desenha enquanto algo se move: parado, a imagem fica 100% estável
    const moving =
      t < 2.4 ||
      (t > CYCLE_START && (t - CYCLE_START) % CYCLE < MOVE + 0.1) ||
      Math.abs(target - prog) > 1e-4 || Math.abs(tx - px) > 1e-4 || Math.abs(ty - py) > 1e-4 || dirty
    if (!moving) return
    dirty = false
    place(t)
    render()
  }

  function place(t: number) {
    // rodízio: passo atual e progresso da troca
    const ct = still ? -1 : t - CYCLE_START
    const step = ct < 0 ? 0 : Math.floor(ct / CYCLE) + 1
    const mk = ct < 0 ? 1 : easeInOut(clamp((ct - (step - 1) * CYCLE) / MOVE))
    for (const it of items) {
      // entrada: sobe da profundidade em cascata
      const e = still ? 1 : easeOut(clamp((t - 0.15 - it.delay) / 1.6))
      let hx = it.home.x
      let hy = it.home.y
      let hz = it.home.z
      if (it.lane !== undefined && step > 0) {
        const from = SLOTS[(it.lane + step - 1) % 3]
        const to = SLOTS[(it.lane + step) % 3]
        const arc = Math.sin(Math.PI * mk)
        hx = from.x + (to.x - from.x) * mk
        hz = from.z + (to.z - from.z) * mk
        // quem sai da frente para o fundo passa por baixo e mais longe, sem cruzar as outras
        const goingBack = to.z < from.z - 2
        hy = from.y + (to.y - from.y) * mk + (goingBack ? -0.5 * arc : 0.15 * arc)
        if (goingBack) hz -= 1.6 * arc
      }
      const depth = hz
      it.obj.position.set(
        hx,
        hy - (1 - e) * 0.9 + prog * depth * -0.35,
        hz - (1 - e) * 4 + prog * depth * 0.6,
      )
      it.obj.rotation.set(
        it.rot.x + (1 - e) * 0.35,
        it.rot.y + (1 - e) * -0.25,
        it.rot.z,
      )
      it.obj.scale.setScalar(0.92 + e * 0.08)
      // brilho acompanha o mouse
      it.sheen.material && ((it.sheen.material as THREE.MeshBasicMaterial).map!.offset.x = -px * 0.35 - 0.1)
      ;(it.sheen.material as THREE.MeshBasicMaterial).opacity = 0.05 * e
    }
    if (step > 0 && mk >= 0.5) {
      const front = (((2 - step) % 3) + 3) % 3
      if (front !== phoneSite && phoneTex[front]) {
        phoneSite = front
        ph.screen.map = phoneTex[front]
        ph.screen.needsUpdate = true
      }
    }
    root.position.set(baseX, baseY + prog * 0.8, 0)
    root.rotation.set(0.1 + py * 0.035 + prog * 0.12, turn + px * 0.08, 0.015)
  }

  const ro = new ResizeObserver(layout)
  ro.observe(canvas)
  layout()
  if (still) {
    place(10)
    render()
  } else {
    raf = requestAnimationFrame(frame)
  }

  return {
    setProgress: (p) => {
      target = clamp(p)
      if (still) {
        prog = 0
      }
    },
    setPointer: (x, y) => {
      tx = x
      ty = y
    },
    setActive: (on) => {
      active = on
      if (on && !raf && !still) {
        dirty = true
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    },
    destroy: () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      geos.forEach((g) => g.dispose())
      screens.forEach((m) => {
        ;(m as THREE.MeshBasicMaterial).map?.dispose()
        m.dispose()
      })
      Object.values(M).forEach((m) => m.dispose())
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
