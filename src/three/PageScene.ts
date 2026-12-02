// ---------------------------------------------------------------
// Cena 3D da abertura: uma landing page construída em metal, vidro
// e grafite. Com a rolagem, as peças saem da desordem, abrem em
// camadas (vista explodida) e se encaixam numa página pronta.
// ---------------------------------------------------------------
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

type Piece = {
  mesh: THREE.Object3D
  home: THREE.Vector3
  from: THREE.Vector3
  rot: THREE.Euler
  delay: number
  layer: number
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

// gerador pseudoaleatório com semente: a "bagunça" é sempre a mesma
function rng(seed: number) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

export type SceneHandle = {
  setProgress: (p: number) => void
  setPointer: (x: number, y: number) => void
  setActive: (on: boolean) => void
  destroy: () => void
}

export function createPageScene(canvas: HTMLCanvasElement, opts: { still?: boolean } = {}): SceneHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  const mobile = window.matchMedia('(max-width: 760px)').matches
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.9

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  camera.position.set(0, 0, 11)

  // luzes: chave quente-neutra, recorte frio e um toque verde de assinatura
  const key = new THREE.DirectionalLight(0xffffff, 1.6)
  key.position.set(-4, 5, 6)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0xdfe6ff, 1.2)
  rim.position.set(5, 2, -4)
  scene.add(rim)
  const glow = new THREE.PointLight(0x3be37f, 4, 6, 2)
  glow.position.set(-1.6, -0.6, 1.2)
  scene.add(glow)

  // materiais
  const M = {
    alu: new THREE.MeshPhysicalMaterial({ color: 0xd5d8da, metalness: 1, roughness: 0.3, clearcoat: 0.4, clearcoatRoughness: 0.25 }),
    graphite: new THREE.MeshPhysicalMaterial({ color: 0x1b1d1c, metalness: 0.5, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.18 }),
    ink: new THREE.MeshPhysicalMaterial({ color: 0x0b0c0b, metalness: 0.2, roughness: 0.5, clearcoat: 0.5 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x101312, metalness: 0.1, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.04 }),
    green: new THREE.MeshStandardMaterial({ color: 0x3be37f, emissive: 0x3be37f, emissiveIntensity: 0.45, roughness: 0.3, metalness: 0.1 }),
    line: new THREE.MeshStandardMaterial({ color: 0x8b908d, roughness: 0.5, metalness: 0.4 }),
    silver: new THREE.MeshPhysicalMaterial({ color: 0xe9ebec, metalness: 1, roughness: 0.18 }),
  }

  const page = new THREE.Group()
  scene.add(page)
  const pieces: Piece[] = []
  const rand = rng(7)

  const box = (w: number, h: number, d: number, r: number, mat: THREE.Material) =>
    new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat)

  const add = (mesh: THREE.Object3D, x: number, y: number, z: number, layer: number, spread = 1) => {
    const home = new THREE.Vector3(x, y, z)
    // a desordem fica do lado direito, longe do título
    const from = new THREE.Vector3(
      x * 0.9 + 0.9 * spread + (rand() - 0.4) * 4.6 * spread,
      y * 1.25 + (rand() - 0.5) * 3.4 * spread,
      (rand() - 0.45) * 3.2 * spread,
    )
    const rot = new THREE.Euler((rand() - 0.5) * 1.8 * spread, (rand() - 0.5) * 2.0 * spread, (rand() - 0.5) * 1.3 * spread)
    mesh.position.copy(from)
    page.add(mesh)
    pieces.push({ mesh, home, from, rot, delay: rand() * 0.25, layer })
  }

  // base: a "folha" de alumínio
  add(box(4.8, 3.0, 0.08, 0.06, M.alu), 0, 0, 0, 0, 0.35)
  // barra de navegação
  add(box(4.5, 0.24, 0.05, 0.03, M.graphite), 0, 1.27, 0.08, 1)
  add(box(0.34, 0.1, 0.03, 0.02, M.green), -1.95, 1.27, 0.12, 2)
  ;[1.15, 1.5, 1.85].forEach((x) => add(box(0.24, 0.05, 0.02, 0.01, M.line), x, 1.27, 0.12, 2))
  // título e texto
  add(box(2.15, 0.28, 0.05, 0.03, M.ink), -1.07, 0.78, 0.08, 1)
  add(box(1.55, 0.28, 0.05, 0.03, M.ink), -1.37, 0.42, 0.08, 1)
  add(box(1.9, 0.06, 0.02, 0.01, M.line), -1.2, 0.13, 0.07, 1)
  add(box(1.5, 0.06, 0.02, 0.01, M.line), -1.4, 0.0, 0.07, 1)
  // botão (o verde da marca)
  add(box(0.95, 0.25, 0.08, 0.11, M.green), -1.62, -0.33, 0.1, 3)
  // painel de imagem em vidro, com sol e montanha
  add(box(1.78, 1.26, 0.06, 0.05, M.glass), 1.13, 0.43, 0.08, 2)
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.13, 32, 16), M.green)
  add(sun, 1.62, 0.76, 0.2, 4)
  const hill = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.05, 3), M.silver)
  hill.rotation.x = Math.PI / 2
  const hillWrap = new THREE.Group()
  hillWrap.add(hill)
  add(hillWrap, 0.9, 0.12, 0.14, 3)
  // três blocos de serviço
  ;[-1.5, 0, 1.5].forEach((x, i) => {
    add(box(1.36, 0.62, 0.05, 0.04, M.graphite), x, -0.95, 0.08, 1)
    add(box(0.5, 0.06, 0.02, 0.01, i === 1 ? M.green : M.line), x - 0.36, -0.82, 0.12, 2)
    add(box(0.9, 0.05, 0.02, 0.01, M.line), x - 0.14, -1.0, 0.12, 2)
  })

  // sombra de contato (textura radial suave)
  const sc = document.createElement('canvas')
  sc.width = sc.height = 128
  const g = sc.getContext('2d')!
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, 'rgba(0,0,0,.75)')
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 2.2),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -2.25
  scene.add(shadow)

  // estado
  let target = opts.still ? 1 : 0
  let prog = target
  let px = 0
  let py = 0
  let tx = 0
  let ty = 0
  let active = true
  let raf = 0
  const clock = new THREE.Clock()

  const layout = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const narrow = camera.aspect < 0.9
    // largura visível na distância da câmera
    const visW = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect
    const s = narrow ? Math.min(1, (visW * 0.9) / 4.8) : Math.min(0.9, (visW * 0.42) / 4.8)
    page.scale.setScalar(s)
    page.userData.baseX = narrow ? 0 : visW * 0.19
    page.userData.baseY = narrow ? -0.35 : -0.15
    shadow.scale.setScalar(s)
  }

  const frame = () => {
    raf = active ? requestAnimationFrame(frame) : 0
    const t = clock.getElapsedTime()
    // amortecimento: rolagem e mouse viram movimento natural, sem trancos
    prog += (target - prog) * 0.075
    px += (tx - px) * 0.05
    py += (ty - py) * 0.05

    for (const pc of pieces) {
      const k = ease(clamp((prog - pc.delay) / 0.62))
      // na metade do caminho as camadas se afastam (vista explodida)
      const explode = Math.sin(Math.PI * clamp(prog * 1.15)) * pc.layer * 0.32
      pc.mesh.position.set(
        mix(pc.from.x, pc.home.x, k),
        mix(pc.from.y, pc.home.y, k),
        mix(pc.from.z, pc.home.z, k) + explode,
      )
      pc.mesh.rotation.set(mix(pc.rot.x, 0, k), mix(pc.rot.y, 0, k), mix(pc.rot.z, 0, k))
    }

    const done = ease(clamp(prog))
    page.rotation.x = mix(0.55, 0.1, done) + py * 0.12 + Math.sin(t * 0.5) * 0.015
    page.rotation.y = mix(-0.85, -0.3, done) + px * 0.22 + Math.sin(t * 0.37) * 0.02
    page.rotation.z = mix(0.12, 0, done)
    page.position.x = page.userData.baseX ?? 0
    page.position.y = (page.userData.baseY ?? 0) + Math.sin(t * 0.8) * 0.05
    camera.position.z = mix(12.5, 10.5, done)
    ;(shadow.material as THREE.MeshBasicMaterial).opacity = mix(0.15, 0.85, done)
    shadow.position.x = page.position.x
    glow.intensity = mix(0.6, 3.2, done)

    renderer.render(scene, camera)
  }

  const ro = new ResizeObserver(layout)
  ro.observe(canvas)
  layout()
  frame()

  return {
    setProgress: (p) => {
      target = clamp(p)
    },
    setPointer: (x, y) => {
      tx = x
      ty = y
    },
    setActive: (on) => {
      active = on
      if (on && !raf) {
        clock.getDelta()
        frame()
      }
    },
    destroy: () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        m.geometry?.dispose?.()
      })
      Object.values(M).forEach((m) => m.dispose())
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
