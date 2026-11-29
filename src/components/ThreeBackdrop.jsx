import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeBackdrop() {
  const host = useRef(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, el.clientWidth / el.clientHeight, 0.1, 100)
    camera.position.z = 11
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7))
    renderer.setSize(el.clientWidth, el.clientHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    el.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 1.8))
    const lightA = new THREE.PointLight(0xc6aaff, 22, 30)
    lightA.position.set(-4, 3, 5)
    scene.add(lightA)
    const lightB = new THREE.PointLight(0x9ce8ff, 18, 30)
    lightB.position.set(4, -2, 4)
    scene.add(lightB)

    const group = new THREE.Group()
    scene.add(group)
    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8f3ff, metalness: 0.22, roughness: 0.12,
      transmission: 0.18, thickness: 1.2, clearcoat: 1, clearcoatRoughness: 0.08
    })
    const pearlGeo = new THREE.SphereGeometry(1, 48, 48)
    const pearls = []
    for (let i = 0; i < 15; i++) {
      const pearl = new THREE.Mesh(pearlGeo, pearlMat.clone())
      const scale = 0.12 + Math.random() * 0.36
      pearl.scale.setScalar(scale)
      pearl.position.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 3)
      pearl.userData = { offset: Math.random() * 6, speed: 0.25 + Math.random() * 0.45 }
      group.add(pearl); pearls.push(pearl)
    }

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-7, -1.9, -1.2), new THREE.Vector3(-3.5, 1.8, -0.6),
      new THREE.Vector3(0, -1.2, -1), new THREE.Vector3(3.8, 2, -0.8),
      new THREE.Vector3(7, -1.3, -1.1)
    ])
    const ribbonGeo = new THREE.TubeGeometry(curve, 180, 0.035, 8, false)
    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9b8ff, metalness: 0.6, roughness: 0.14,
      transmission: 0.45, thickness: 1, clearcoat: 1, emissive: 0x36265b, emissiveIntensity: 0.35
    })
    const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat)
    group.add(ribbon)

    const pointer = { x: 0, y: 0 }
    const onMove = e => {
      const rect = el.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    el.addEventListener('pointermove', onMove)
    let frame = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      const t = performance.now() * 0.00035
      pearls.forEach(p => {
        p.position.y += Math.sin(t * p.userData.speed + p.userData.offset) * 0.0018
        p.rotation.y += 0.0015
      })
      group.rotation.y += (pointer.x * 0.035 - group.rotation.y) * 0.018
      group.rotation.x += (-pointer.y * 0.025 - group.rotation.x) * 0.018
      ribbon.rotation.z = Math.sin(t) * 0.035
      renderer.render(scene, camera)
    }
    animate()

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); el.removeEventListener('pointermove', onMove)
      ribbonGeo.dispose(); ribbonMat.dispose(); pearlGeo.dispose(); pearlMat.dispose()
      pearls.forEach(p => p.material.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement)
    }
  }, [])

  return <div className="three-backdrop" ref={host} aria-hidden="true" />
}