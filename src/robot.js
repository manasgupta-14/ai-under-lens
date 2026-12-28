import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// A small robot, built from code (no model files), inspecting the world through a lens.
export function createRobot(host, { still = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 100)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  scene.environment = pmrem.fromScene(room, .04).texture
  scene.environmentIntensity = .75
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(3, 4, 5)
  const rim = new THREE.DirectionalLight(0x02adfd, 3); rim.position.set(-5, 2, -3)
  scene.add(key, rim)

  const paint = (color, o) => new THREE.MeshPhysicalMaterial({ color, roughness: .28, clearcoat: 1, clearcoatRoughness: .12, ...o })
  const white = paint(0xeef4ff)
  const navy = paint(0x0a1f5c, { metalness: .35 })
  const visor = paint(0x010a26, { roughness: .08 })
  const metal = paint(0x8fa3c8, { metalness: .9, roughness: .3 })
  const glow = new THREE.MeshBasicMaterial({ color: 0x22c3ff, toneMapped: false })

  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m
  }
  const ball = r => new THREE.SphereGeometry(r, 40, 28)
  const box = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 8, r)
  const disc = (r, h) => new THREE.CylinderGeometry(r, r, h, 48)
  const ring = (r, t, arc) => new THREE.TorusGeometry(r, t, 16, 72, arc)

  const bot = new THREE.Group(); scene.add(bot)

  // head
  const head = new THREE.Group(); head.position.y = .62; bot.add(head)
  add(head, box(2.1, 1.62, 1.6, .72), white)
  add(head, box(1.72, 1.08, .34, .165), visor, 0, -.02, .7)
  const eyes = [-.38, .38].map(x => add(head, new THREE.CapsuleGeometry(.13, .16, 8, 24), glow, x, .04, .89))
  eyes.forEach(e => e.scale.z = .25)
  add(head, ring(.17, .028, Math.PI), glow, 0, -.22, .88).rotation.z = Math.PI
  for (const s of [-1, 1]) {
    add(head, disc(.36, .24), navy, s * 1.08).rotation.z = Math.PI / 2
    add(head, ring(.22, .035), glow, s * 1.21).rotation.y = Math.PI / 2
  }
  add(head, disc(.035, .34), metal, 0, .96)
  const tip = add(head, ball(.11), glow, 0, 1.18)

  // neck and body
  for (let i = 0; i < 3; i++) add(bot, ring(.34 - i * .015, .065), metal, 0, -.24 - i * .11).rotation.x = Math.PI / 2
  const profile = [[0, -2.25], [.42, -2.2], [.7, -1.9], [.92, -1.3], [.9, -.82], [.62, -.56], [0, -.5]].map(p => new THREE.Vector2(...p))
  add(bot, new THREE.LatheGeometry(new THREE.SplineCurve(profile).getPoints(48), 64), white)
  const chest = new THREE.Group(); chest.position.set(0, -1.18, .9); bot.add(chest)
  add(chest, disc(.3, .08), visor).rotation.x = Math.PI / 2
  add(chest, ring(.3, .035), metal, 0, 0, .04)
  const core = add(chest, ball(.13), glow, 0, 0, .05); core.scale.z = .4
  add(bot, ring(.8, .03), navy, 0, -1.74).rotation.x = Math.PI / 2

  // arms: two bones stretched between shoulder, elbow and hand every frame
  const up = new THREE.Vector3(0, 1, 0)
  const arm = s => {
    const shoulder = new THREE.Vector3(s * 1.02, -.86, 0)
    add(bot, ball(.27), navy, shoulder.x, shoulder.y)
    const bone = r => add(bot, new THREE.CylinderGeometry(r, r * .85, 1, 24), white)
    const a = bone(.15), b = bone(.14), elbow = add(bot, ball(.17), metal), hand = add(bot, ball(.24), navy)
    const elbowAt = new THREE.Vector3(), d = new THREE.Vector3()
    const stretch = (m, p, q) => {
      d.subVectors(q, p); m.scale.y = d.length(); m.position.addVectors(p, q).multiplyScalar(.5)
      m.quaternion.setFromUnitVectors(up, d.normalize())
    }
    return to => {
      elbowAt.addVectors(shoulder, to).multiplyScalar(.5); elbowAt.x += s * .4; elbowAt.y -= .28
      stretch(a, shoulder, elbowAt); stretch(b, elbowAt, to); elbow.position.copy(elbowAt); hand.position.copy(to)
    }
  }
  const left = arm(-1), right = arm(1)
  // which option is being shown: side -1 left / 1 right, height 1 top … -1 bottom
  const target = { side: 0, h: 0 }
  const restL = new THREE.Vector3(-1.62, -1.72, .35), restR = new THREE.Vector3(1.62, -1.72, .35), restLens = new THREE.Vector3(1.72, -.6, .55)
  const lensNow = restLens.clone(), goal = new THREE.Vector3(), grip = new THREE.Vector3(), handAt = new THREE.Vector3()
  let tilt = -.28

  // magnifying glass
  const lens = new THREE.Group(); bot.add(lens)
  add(lens, ring(.52, .085), navy)
  add(lens, ring(.43, .018), glow)
  add(lens, new THREE.CircleGeometry(.45, 64), new THREE.MeshPhysicalMaterial({ color: 0x8fdcff, transparent: true, opacity: .16, roughness: 0, clearcoat: 1, depthWrite: false }))
  add(lens, ring(.33, .012, Math.PI * .4), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0, 0, .02).rotation.z = Math.PI * .55
  add(lens, disc(.085, .62), navy, 0, -.88)
  add(lens, disc(.1, .1), metal, 0, -.62)

  // soft floor shadow
  const c = document.createElement('canvas'); c.width = c.height = 128
  const g = c.getContext('2d'), grad = g.createRadialGradient(64, 64, 4, 64, 64, 62)
  grad.addColorStop(0, 'rgba(2,20,68,.35)'); grad.addColorStop(1, 'rgba(2,20,68,0)')
  g.fillStyle = grad; g.fillRect(0, 0, 128, 128)
  const shadow = add(scene, new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }), 0, -2.55)
  shadow.rotation.x = -Math.PI / 2

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // keep the whole robot (about 4.4 wide, 4.7 tall) in view
    const half = Math.tan(THREE.MathUtils.degToRad(15))
    camera.position.set(0, .35, Math.max(5.15 / 2 / half, (camera.aspect < 1.2 ? 6.3 : 4.4) / 2 / half / camera.aspect) + .9)
    camera.lookAt(0, -.62, 0)
    camera.updateProjectionMatrix()
    if (still) renderer.render(scene, camera)
  }

  const look = { x: 0, y: 0 }, pointer = { x: 0, y: 0, t: -9 }
  let time = 0
  const onMove = e => {
    const r = host.getBoundingClientRect()
    pointer.x = THREE.MathUtils.clamp((e.clientX - r.left - r.width / 2) / 600, -1, 1)
    pointer.y = THREE.MathUtils.clamp((e.clientY - r.top - r.height / 2) / 450, -1, 1)
    pointer.t = time
  }
  const ease = k => k * k * (3 - 2 * k)

  function frame(t) {
    time = t
    const { side, h } = target
    const follow = t - pointer.t < 1.5 ? .3 : 0
    look.x += (side * .75 + pointer.x * follow - look.x) * .07
    look.y += (-h * .28 + pointer.y * follow - look.y) * .07
    head.rotation.set(look.y * .45, look.x * .7, -side * .05 + Math.sin(t * .7) * .025)
    bot.rotation.y = look.x * .2
    bot.rotation.z = -side * .035
    bot.position.y = Math.sin(t * 1.5) * .06
    shadow.scale.setScalar(1 - bot.position.y * 1.2)

    const b = t % 3.7
    eyes.forEach(e => e.scale.y = b < .16 ? Math.max(.08, Math.abs(b - .08) / .08) : 1)
    tip.scale.setScalar(1 + Math.sin(t * 4) * .18)
    core.scale.set(1 + Math.sin(t * 2.4) * .14, 1 + Math.sin(t * 2.4) * .14, .4)

    // the lens travels to whichever side the option is on, passing from hand to hand
    const k = still ? 1 : .07
    goal.copy(restLens)
    if (side) goal.set(side * 1.68 + Math.sin(t * 5) * .05, .05 + h * .95, .7)
    lensNow.lerp(goal, k)
    lens.position.copy(lensNow)
    lens.position.z += .85 * Math.max(0, 1 - Math.abs(lensNow.x) / 1.6) // swing clear of the body
    tilt += ((side ? side * (-.75 + h * .35) : -.28) - tilt) * k
    lens.rotation.set(0, -.2 * side, tilt)
    grip.set(0, -1.05, 0).applyEuler(lens.rotation).add(lens.position)

    // a hand holds the handle while the lens is on its side; both hold it mid-way
    const holds = dir => ease(THREE.MathUtils.clamp((lensNow.x * dir + .7) / 1.2, 0, 1))
    right(handAt.copy(restR).lerp(grip, holds(1)))
    handAt.copy(restL).lerp(grip, holds(-1))
    const wave = 1 - ease(THREE.MathUtils.clamp(t - 1.6, 0, 1))
    if (wave > 0) handAt.lerp(goal.set(-1.9 + Math.sin(t * 9) * .22, .05, .4), wave)
    left(handAt)
    renderer.render(scene, camera)
  }

  const clock = new THREE.Timer()
  let elapsed = 0
  const loop = () => { clock.update(); elapsed += Math.min(clock.getDelta(), .05); frame(elapsed) }
  const size = new ResizeObserver(resize); size.observe(host); resize()
  let seen
  if (still) frame(3.8)
  else {
    seen = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? loop : null))
    seen.observe(host)
    addEventListener('pointermove', onMove, { passive: true })
  }

  const point = (side, h) => {
    target.side = side; target.h = h
    if (still) frame(3.8)
  }
  const destroy = () => {
    renderer.setAnimationLoop(null); size.disconnect(); seen?.disconnect(); removeEventListener('pointermove', onMove)
    scene.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose() })
    scene.environment.dispose(); room.dispose(); pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss()
    renderer.domElement.remove()
  }
  return { point, destroy }
}
