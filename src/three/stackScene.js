import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// The stack, drawn abstractly: three forms — Interface, API, Data — stacked
// on one axis, with a spiral of particles flowing up through them.
//   Interface: a thin glassy disc with ripples, the surface people touch.
//   API:       a satin ring, the contract everything passes through.
//   Data:      a faceted gem in a wire cage, what everything stands on.
// React drives it through a small imperative API:
// setProgress (scroll), setPointer (tilt), setFocus (which layer is lit).

const TEAL = new THREE.Color('#1a8b9c')
const DEEP = new THREE.Color('#10707e')
const MIST = new THREE.Color('#9fd8df')

const GAP_TIGHT = 0.95
const GAP_OPEN = 2.45

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = (a, b, t) => a + (b - a) * t

function dotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.4, 'rgba(255,255,255,0.8)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function ring(radius, color, opacity, segments = 160) {
  const pts = []
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2
    pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius))
  }
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  return new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), mat)
}

// Phones get MeshStandardMaterial: the same colours and env reflections,
// without the clearcoat and sheen layers that make the physical shader
// slow to compile and heavy to run on mobile GPUs.
let LITE = false

function satin(color, extra = {}) {
  if (LITE) {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.22,
      metalness: 0.08,
      transparent: true,
      ...extra,
    })
  }
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    sheen: 0.6,
    sheenColor: new THREE.Color('#e6f7f9'),
    transparent: true,
    ...extra,
  })
}

// Each builder returns { group, spin(t), mats: [{ mat, base }] } so the
// render loop can dim, light and rotate every form the same way.
function buildInterface() {
  const group = new THREE.Group()
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.55, 1.55, 0.1, LITE ? 64 : 128),
    satin(MIST, { roughness: 0.12, opacity: 0.85 })
  )
  group.add(disc)
  const ripples = [1.85, 2.15, 2.45].map((r, i) => {
    const l = ring(r, TEAL, 0.5 - i * 0.13, LITE ? 96 : 160)
    group.add(l)
    return l
  })
  return {
    group,
    mats: [{ mat: disc.material, base: 0.85 }, ...ripples.map((l) => ({ mat: l.material, base: l.material.opacity }))],
    spin(t) {
      group.rotation.x = 0.55 + Math.sin(t * 0.5) * 0.08
      group.rotation.z = Math.sin(t * 0.35) * 0.1
      ripples.forEach((l, i) => {
        l.position.y = Math.sin(t * 1.2 + i * 0.9) * 0.06
        l.scale.setScalar(1 + Math.sin(t * 0.8 + i) * 0.02)
      })
    },
  }
}

function buildApi() {
  const group = new THREE.Group()
  const torus = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.3, LITE ? 32 : 64, LITE ? 96 : 180), satin(TEAL, { opacity: 1 }))
  group.add(torus)
  const halo = ring(1.95, DEEP, 0.35)
  halo.rotation.x = Math.PI / 2
  group.add(halo)
  return {
    group,
    mats: [
      { mat: torus.material, base: 1 },
      { mat: halo.material, base: 0.35 },
    ],
    spin(t) {
      torus.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.15
      torus.rotation.y = t * 0.35
      halo.rotation.y = -t * 0.2
      halo.rotation.z = 0.4 + Math.sin(t * 0.3) * 0.1
    },
  }
}

function buildData() {
  const group = new THREE.Group()
  const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 0), satin(DEEP, { flatShading: true, opacity: 1 }))
  group.add(gem)
  const cage = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.55, 1)),
    new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.35 })
  )
  group.add(cage)
  return {
    group,
    mats: [
      { mat: gem.material, base: 1 },
      { mat: cage.material, base: 0.35 },
    ],
    spin(t) {
      gem.rotation.y = t * 0.3
      gem.rotation.x = t * 0.18
      cage.rotation.y = -t * 0.12
      cage.rotation.z = t * 0.07
    },
  }
}

// Wait for the browser to paint and breathe between the heavy setup steps,
// so scrolling and taps stay responsive while the scene is built.
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)))

// lite: phones and tablets. Lower pixel ratio, lighter materials and
// geometry, fewer particles.
export async function createStackScene(canvas, { reduced = false, lite = false } = {}) {
  LITE = lite
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: lite ? 'default' : 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, lite ? 1.5 : 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const envMap = pmrem.fromScene(room, 0.04).texture
  room.traverse((o) => {
    o.geometry?.dispose()
    o.material?.dispose()
  })
  scene.environment = envMap
  await nextFrame()

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  const camHome = new THREE.Vector3(0, 2.4, 16)
  const camBase = camHome.clone()
  camera.position.copy(camBase)

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8eef1, 0.9))
  const key = new THREE.DirectionalLight(0xffffff, 1.4)
  key.position.set(4, 8, 6)
  scene.add(key)

  // Everything that tilts with the pointer.
  const rig = new THREE.Group()
  scene.add(rig)

  const forms = [buildInterface(), buildApi(), buildData()].map((f) => {
    rig.add(f.group)
    return { ...f, glow: 0, dim: 1 }
  })

  // Two wide orbits around the whole composition.
  const orbits = [ring(3.6, TEAL, 0.18, lite ? 120 : 220), ring(4.2, DEEP, 0.1, lite ? 120 : 220)]
  orbits[0].rotation.set(1.2, 0, 0.35)
  orbits[1].rotation.set(1.35, 0, -0.5)
  orbits.forEach((o) => rig.add(o))

  // A spiral of particles rising through the stack: requests going up,
  // responses coming back down.
  const COUNT = reduced ? 220 : lite ? 300 : 620
  const pos = new Float32Array(COUNT * 3)
  const seeds = Array.from({ length: COUNT }, () => ({
    a: Math.random() * Math.PI * 2,
    h: Math.random(),
    r: 1.9 + Math.random() * 0.9,
    v: 0.05 + Math.random() * 0.08,
    dir: Math.random() < 0.7 ? 1 : -1,
  }))
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const dot = dotTexture()
  const pMat = new THREE.PointsMaterial({
    color: TEAL,
    size: 0.075,
    map: dot,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
  })
  rig.add(new THREE.Points(pGeo, pMat))

  // State driven from outside.
  let progressTarget = 0
  let progress = 0
  let focus = -1
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let viewShift = { x: 0, y: 0 }
  let width = 1
  let height = 1

  function resize() {
    width = canvas.clientWidth || 1
    height = canvas.clientHeight || 1
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    // Tall phone screens: pull the camera back so the stack fits across.
    const fitScale = camera.aspect < 1 ? Math.min(1.9, 1.05 / Math.sqrt(camera.aspect)) : 1
    camBase.copy(camHome).multiplyScalar(fitScale)
    // Shift the rendered image so the stack sits beside the text, not under it.
    camera.setViewOffset(width, height, -viewShift.x * width, -viewShift.y * height, width, height)
    camera.updateProjectionMatrix()
  }

  const lookAt = new THREE.Vector3()
  const clock = new THREE.Clock()
  let raf = 0
  let running = false
  let time = 0

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05)
    if (!reduced) time += dt
    const t = time

    progress = lerp(progress, progressTarget, reduced ? 1 : 0.08)
    pointer.x = lerp(pointer.x, pointer.tx, 0.06)
    pointer.y = lerp(pointer.y, pointer.ty, 0.06)

    // 0 → forms gathered, 1 → pulled apart into a zig-zag.
    const open = smooth(0.06, 0.28, progress)
    const gap = lerp(GAP_TIGHT, GAP_OPEN, open)
    const ys = [gap, 0, -gap]
    const xs = [-0.45 * open, 0.45 * open, -0.25 * open]

    forms.forEach((f, i) => {
      const float = reduced ? 0 : Math.sin(t * 0.9 + i * 1.3) * 0.08
      f.group.position.set(xs[i], ys[i] + float, 0)
      f.spin(t)

      const lit = focus === i ? 1 : 0
      const dimmed = focus >= 0 && focus !== i
      f.glow = lerp(f.glow, lit, 0.1)
      f.dim = lerp(f.dim, dimmed ? 0.18 : 1, 0.1)
      f.mats.forEach(({ mat, base }) => (mat.opacity = base * f.dim))
      f.group.scale.setScalar(1 + f.glow * 0.14)
    })

    orbits[0].rotation.y = t * 0.05
    orbits[1].rotation.y = -t * 0.035

    const top = ys[0] + 1.2
    const bottom = ys[2] - 1.2
    seeds.forEach((s, i) => {
      if (!reduced) {
        s.h = (s.h + dt * s.v * s.dir + 1) % 1
        s.a += dt * 0.35 * s.dir
      }
      // Pinch the spiral in where it passes each form.
      const y = lerp(bottom, top, s.h)
      const near = Math.min(Math.abs(y - ys[0]), Math.abs(y - ys[1]), Math.abs(y - ys[2]))
      const r = s.r * lerp(0.8, 1, clamp(near / 1.2)) * lerp(0.75, 1, open)
      pos[i * 3] = Math.cos(s.a) * r
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = Math.sin(s.a) * r
    })
    pGeo.attributes.position.needsUpdate = true
    pMat.opacity = focus >= 0 ? 0.45 : 0.75

    rig.rotation.y = pointer.x * 0.3
    rig.rotation.x = pointer.y * 0.1

    // Camera eases toward the lit form during the layer tour.
    const focusY = focus >= 0 ? ys[focus] : 0
    const zoom = lerp(1, 0.72, focus >= 0 ? 1 : open * 0.25)
    camera.position.set(camBase.x * zoom, camBase.y * zoom + focusY * 0.6, camBase.z * zoom)
    lookAt.y = lerp(lookAt.y, focusY * 0.8, 0.08)
    lookAt.x = lerp(lookAt.x, focus >= 0 ? xs[focus] * 0.6 : 0, 0.08)
    camera.lookAt(lookAt)

    renderer.render(scene, camera)
    if (running) raf = requestAnimationFrame(frame)
  }

  resize()

  // Compile every shader before the first frame (in parallel where the
  // driver supports it) instead of stalling inside the first render.
  await nextFrame()
  try {
    await renderer.compileAsync(scene, camera)
  } catch {
    // Older drivers: the first render compiles them instead.
  }

  return {
    start() {
      if (running) return
      running = true
      clock.getDelta()
      raf = requestAnimationFrame(frame)
    },
    stop() {
      running = false
      cancelAnimationFrame(raf)
    },
    renderOnce() {
      frame()
    },
    resize,
    setProgress(p) {
      progressTarget = clamp(p)
    },
    setFocus(i) {
      focus = i
    },
    setPointer(x, y) {
      pointer.tx = x
      pointer.ty = y
    },
    setViewShift(x, y) {
      viewShift = { x, y }
      resize()
    },
    dispose() {
      running = false
      cancelAnimationFrame(raf)
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.dispose()
      })
      dot.dispose()
      envMap.dispose()
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
