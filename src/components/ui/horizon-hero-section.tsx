import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

gsap.registerPlugin(ScrollTrigger)

interface HorizonHeroProps {
  name?: string
  taglineLine1?: string
  taglineLine2?: string
}

const HORIZON_CSS = `
.cosmos-style {
  position: relative;
  width: 100%;
  min-height: 240dvh;
  background: #03040a;
  color: #f8fafc;
  overflow-x: clip;
}
.hero-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100dvh;
  pointer-events: none;
  z-index: 0;
}
.side-menu {
  position: fixed;
  left: 24px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}
.menu-icon {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.menu-icon span {
  display: block;
  width: 22px;
  height: 1.5px;
  background: rgba(248, 250, 252, 0.8);
}
.vertical-text {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  font-size: 11px;
  letter-spacing: 0.35em;
  color: rgba(248, 250, 252, 0.65);
}
.hero-content {
  position: relative;
  z-index: 10;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
}
.hero-title {
  font-size: clamp(3.2rem, 11vw, 9.5rem);
  font-weight: 800;
  letter-spacing: 0.14em;
  line-height: 1;
  color: #ffffff;
  text-shadow: 0 0 40px rgba(96, 165, 250, 0.35);
}
.hero-subtitle {
  margin-top: 1.5rem;
  font-size: clamp(0.95rem, 1.5vw, 1.25rem);
  line-height: 1.8;
  color: rgba(226, 232, 240, 0.82);
  letter-spacing: 0.04em;
}
.scroll-progress {
  position: fixed;
  right: 28px;
  bottom: 28px;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  letter-spacing: 0.2em;
  color: rgba(248, 250, 252, 0.75);
}
.progress-track {
  width: 72px;
  height: 2px;
  background: rgba(255, 255, 255, 0.2);
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: #60a5fa;
}
.scroll-sections {
  position: relative;
  z-index: 10;
}
.content-section {
  min-height: 70dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3rem 1.5rem;
}
`

export const Component = ({
  name = 'SYAM',
  taglineLine1 = 'Where vision meets reality,',
  taglineLine2 = 'I design and build the future of web',
}: HorizonHeroProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const scrollProgressRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const smoothCameraPos = useRef({ x: 0, y: 30, z: 100 })

  const [isReady, setIsReady] = useState(false)
  const totalSections = 2

  const threeRefs = useRef<{
    scene: THREE.Scene | null
    camera: THREE.PerspectiveCamera | null
    renderer: THREE.WebGLRenderer | null
    composer: EffectComposer | null
    stars: THREE.Points[]
    nebula: THREE.Mesh | null
    mountains: THREE.Mesh[]
    animationId: number | null
    targetCameraX?: number
    targetCameraY?: number
    targetCameraZ?: number
    locations?: number[]
  }>({
    scene: null,
    camera: null,
    renderer: null,
    composer: null,
    stars: [],
    nebula: null,
    mountains: [],
    animationId: null,
  })

  useEffect(() => {
    const refs = threeRefs.current

    const createStarField = () => {
      const starCount = 5000
      for (let i = 0; i < 3; i++) {
        const geometry = new THREE.BufferGeometry()
        const positions = new Float32Array(starCount * 3)
        const colors = new Float32Array(starCount * 3)
        const sizes = new Float32Array(starCount)

        for (let j = 0; j < starCount; j++) {
          const radius = 200 + Math.random() * 800
          const theta = Math.random() * Math.PI * 2
          const phi = Math.acos(Math.random() * 2 - 1)

          positions[j * 3] = radius * Math.sin(phi) * Math.cos(theta)
          positions[j * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
          positions[j * 3 + 2] = radius * Math.cos(phi)

          const color = new THREE.Color()
          const colorChoice = Math.random()
          if (colorChoice < 0.7) {
            color.setHSL(0, 0, 0.8 + Math.random() * 0.2)
          } else if (colorChoice < 0.9) {
            color.setHSL(0.08, 0.5, 0.8)
          } else {
            color.setHSL(0.6, 0.5, 0.8)
          }

          colors[j * 3] = color.r
          colors[j * 3 + 1] = color.g
          colors[j * 3 + 2] = color.b
          sizes[j] = Math.random() * 2 + 0.5
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

        const material = new THREE.ShaderMaterial({
          uniforms: {
            time: { value: 0 },
            depth: { value: i },
          },
          vertexShader: `
            attribute float size;
            attribute vec3 color;
            varying vec3 vColor;
            uniform float time;
            uniform float depth;
            void main() {
              vColor = color;
              vec3 pos = position;
              float angle = time * 0.05 * (1.0 - depth * 0.3);
              mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
              pos.xy = rot * pos.xy;
              vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
              gl_PointSize = size * (300.0 / -mvPosition.z);
              gl_Position = projectionMatrix * mvPosition;
            }
          `,
          fragmentShader: `
            varying vec3 vColor;
            void main() {
              float dist = length(gl_PointCoord - vec2(0.5));
              if (dist > 0.5) discard;
              float opacity = 1.0 - smoothstep(0.0, 0.5, dist);
              gl_FragColor = vec4(vColor, opacity);
            }
          `,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })

        const stars = new THREE.Points(geometry, material)
        refs.scene?.add(stars)
        refs.stars.push(stars)
      }
    }

    const createNebula = () => {
      const geometry = new THREE.PlaneGeometry(8000, 4000, 100, 100)
      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          color1: { value: new THREE.Color(0x0033ff) },
          color2: { value: new THREE.Color(0xff0066) },
          opacity: { value: 0.3 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying float vElevation;
          uniform float time;
          void main() {
            vUv = uv;
            vec3 pos = position;
            float elevation = sin(pos.x * 0.01 + time) * cos(pos.y * 0.01 + time) * 20.0;
            pos.z += elevation;
            vElevation = elevation;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 color1;
          uniform vec3 color2;
          uniform float opacity;
          uniform float time;
          varying vec2 vUv;
          varying float vElevation;
          void main() {
            float mixFactor = sin(vUv.x * 10.0 + time) * cos(vUv.y * 10.0 + time);
            vec3 color = mix(color1, color2, mixFactor * 0.5 + 0.5);
            float alpha = opacity * (1.0 - length(vUv - 0.5) * 2.0);
            alpha *= 1.0 + vElevation * 0.01;
            gl_FragColor = vec4(color, alpha);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      })

      const nebula = new THREE.Mesh(geometry, material)
      nebula.position.z = -1050
      refs.scene?.add(nebula)
      refs.nebula = nebula
    }

    const createMountains = () => {
      const layers = [
        { distance: -50, height: 60, color: 0x1a1a2e, opacity: 1 },
        { distance: -100, height: 80, color: 0x16213e, opacity: 0.8 },
        { distance: -150, height: 100, color: 0x0f3460, opacity: 0.6 },
        { distance: -200, height: 120, color: 0x0a4668, opacity: 0.4 },
      ]

      layers.forEach((layer, index) => {
        const points: THREE.Vector2[] = []
        const segments = 50
        for (let i = 0; i <= segments; i++) {
          const x = (i / segments - 0.5) * 1000
          const y =
            Math.sin(i * 0.1) * layer.height +
            Math.sin(i * 0.05) * layer.height * 0.5 +
            Math.random() * layer.height * 0.2 -
            100
          points.push(new THREE.Vector2(x, y))
        }
        points.push(new THREE.Vector2(5000, -300))
        points.push(new THREE.Vector2(-5000, -300))

        const shape = new THREE.Shape(points)
        const geometry = new THREE.ShapeGeometry(shape)
        const material = new THREE.MeshBasicMaterial({
          color: layer.color,
          transparent: true,
          opacity: layer.opacity,
          side: THREE.DoubleSide,
        })

        const mountain = new THREE.Mesh(geometry, material)
        mountain.position.z = layer.distance
        mountain.position.y = layer.distance
        mountain.userData = { baseZ: layer.distance, index }
        refs.scene?.add(mountain)
        refs.mountains.push(mountain)
      })
    }

    const createAtmosphere = () => {
      const geometry = new THREE.SphereGeometry(600, 32, 32)
      const material = new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 } },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vPosition = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;
          uniform float time;
          void main() {
            float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
            vec3 atmosphere = vec3(0.3, 0.6, 1.0) * intensity;
            float pulse = sin(time * 2.0) * 0.1 + 0.9;
            atmosphere *= pulse;
            gl_FragColor = vec4(atmosphere, intensity * 0.25);
          }
        `,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
      })

      const atmosphere = new THREE.Mesh(geometry, material)
      refs.scene?.add(atmosphere)
    }

    const getLocation = () => {
      refs.locations = refs.mountains.map(m => m.position.z)
    }

    const animate = () => {
      refs.animationId = requestAnimationFrame(animate)
      const time = Date.now() * 0.001

      refs.stars.forEach(starField => {
        const mat = starField.material as THREE.ShaderMaterial
        if (mat.uniforms) mat.uniforms.time.value = time
      })

      if (refs.nebula) {
        const mat = refs.nebula.material as THREE.ShaderMaterial
        if (mat.uniforms) mat.uniforms.time.value = time * 0.5
      }

      if (refs.camera && refs.targetCameraX !== undefined && refs.targetCameraY !== undefined && refs.targetCameraZ !== undefined) {
        const smoothingFactor = 0.05
        smoothCameraPos.current.x += (refs.targetCameraX - smoothCameraPos.current.x) * smoothingFactor
        smoothCameraPos.current.y += (refs.targetCameraY - smoothCameraPos.current.y) * smoothingFactor
        smoothCameraPos.current.z += (refs.targetCameraZ - smoothCameraPos.current.z) * smoothingFactor

        refs.camera.position.x = smoothCameraPos.current.x + Math.sin(time * 0.1) * 2
        refs.camera.position.y = smoothCameraPos.current.y + Math.cos(time * 0.15) * 1
        refs.camera.position.z = smoothCameraPos.current.z
        refs.camera.lookAt(0, 10, -600)
      }

      refs.mountains.forEach((mountain, i) => {
        const parallaxFactor = 1 + i * 0.5
        mountain.position.x = Math.sin(time * 0.1) * 2 * parallaxFactor
        mountain.position.y = 50 + Math.cos(time * 0.15) * 1 * parallaxFactor
      })

      refs.composer?.render()
    }

    if (!canvasRef.current) return

    refs.scene = new THREE.Scene()
    refs.scene.fog = new THREE.FogExp2(0x000000, 0.00025)

    refs.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000)
    refs.camera.position.z = 100
    refs.camera.position.y = 20

    refs.renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    })
    refs.renderer.setSize(window.innerWidth, window.innerHeight)
    refs.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    refs.renderer.toneMapping = THREE.ACESFilmicToneMapping
    refs.renderer.toneMappingExposure = 0.5

    refs.composer = new EffectComposer(refs.renderer)
    refs.composer.addPass(new RenderPass(refs.scene, refs.camera))
    refs.composer.addPass(
      new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.8, 0.4, 0.85)
    )

    createStarField()
    createNebula()
    createMountains()
    createAtmosphere()
    getLocation()
    animate()
    setIsReady(true)

    const handleResize = () => {
      if (refs.camera && refs.renderer && refs.composer) {
        refs.camera.aspect = window.innerWidth / window.innerHeight
        refs.camera.updateProjectionMatrix()
        refs.renderer.setSize(window.innerWidth, window.innerHeight)
        refs.composer.setSize(window.innerWidth, window.innerHeight)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      if (refs.animationId) cancelAnimationFrame(refs.animationId)
      window.removeEventListener('resize', handleResize)

      refs.stars.forEach(s => {
        s.geometry.dispose()
        ;(s.material as THREE.Material).dispose()
      })
      refs.mountains.forEach(m => {
        m.geometry.dispose()
        ;(m.material as THREE.Material).dispose()
      })
      if (refs.nebula) {
        refs.nebula.geometry.dispose()
        ;(refs.nebula.material as THREE.Material).dispose()
      }
      refs.renderer?.dispose()
    }
  }, [])

  useEffect(() => {
    if (!isReady) return

    gsap.set([menuRef.current, titleRef.current, subtitleRef.current, scrollProgressRef.current], {
      visibility: 'visible',
    })

    const tl = gsap.timeline()
    if (menuRef.current) {
      tl.from(menuRef.current, { x: -100, opacity: 0, duration: 1, ease: 'power3.out' })
    }
    if (titleRef.current) {
      tl.from(titleRef.current, { y: 80, opacity: 0, duration: 1.2, ease: 'power4.out' }, '-=0.5')
    }
    if (subtitleRef.current) {
      const subtitleLines = subtitleRef.current.querySelectorAll('.subtitle-line')
      tl.from(subtitleLines, { y: 40, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out' }, '-=0.8')
    }
    if (scrollProgressRef.current) {
      tl.from(scrollProgressRef.current, { opacity: 0, y: 40, duration: 1, ease: 'power2.out' }, '-=0.5')
    }

    return () => {
      tl.kill()
    }
  }, [isReady])

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      const maxScroll = Math.max(1, documentHeight - windowHeight)
      const progress = Math.min(scrollY / maxScroll, 1)
      const newSection = Math.floor(progress * totalSections)

      const refs = threeRefs.current
      const totalProgress = progress * totalSections
      const sectionProgress = totalProgress % 1

      const cameraPositions = [
        { x: 0, y: 30, z: 300 },
        { x: 0, y: 40, z: -50 },
        { x: 0, y: 50, z: -700 },
      ]

      const currentPos = cameraPositions[newSection] || cameraPositions[0]
      const nextPos = cameraPositions[newSection + 1] || currentPos

      refs.targetCameraX = currentPos.x + (nextPos.x - currentPos.x) * sectionProgress
      refs.targetCameraY = currentPos.y + (nextPos.y - currentPos.y) * sectionProgress
      refs.targetCameraZ = currentPos.z + (nextPos.z - currentPos.z) * sectionProgress

      refs.mountains.forEach((mountain, i) => {
        if (progress > 0.7) {
          mountain.position.z = 600000
        } else if (refs.locations) {
          mountain.position.z = refs.locations[i]
        }
      })

      if (refs.nebula && refs.mountains[3]) {
        refs.nebula.position.z = refs.mountains[3].position.z
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [totalSections])

  return (
    <div ref={containerRef} className='hero-container cosmos-style'>
      <style>{HORIZON_CSS}</style>
      <canvas ref={canvasRef} className='hero-canvas' />

      <div ref={menuRef} className='side-menu' style={{ visibility: 'hidden' }}>
        <div className='menu-icon'>
          <span />
          <span />
          <span />
        </div>
        <div className='vertical-text'>SYAM</div>
      </div>

      <div className='hero-content cosmos-content'>
        <h1 ref={titleRef} className='hero-title'>
          {name}
        </h1>
        <div ref={subtitleRef} className='hero-subtitle cosmos-subtitle'>
          <p className='subtitle-line'>{taglineLine1}</p>
          <p className='subtitle-line'>{taglineLine2}</p>
        </div>
      </div>

      <div ref={scrollProgressRef} className='scroll-progress' style={{ visibility: 'hidden' }}>
      </div>

      <div className='scroll-sections'>
        {[
          {
            title: 'COSMOS',
            line1: 'Full-Stack Developer · React.js, Node.js & Flutter,',
            line2: 'crafting scalable web and AI-powered experiences',
          },
          {
            title: 'INFINITY',
            line1: 'From database architecture to interactive interfaces,',
            line2: 'scroll down to explore my projects and skills',
          },
        ].map(section => (
          <section key={section.title} className='content-section'>
            <h2 className='hero-title'>{section.title}</h2>
            <div className='hero-subtitle cosmos-subtitle'>
              <p className='subtitle-line'>{section.line1}</p>
              <p className='subtitle-line'>{section.line2}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

export default Component
