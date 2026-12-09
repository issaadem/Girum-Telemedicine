"use client"
import { useEffect, useRef } from "react"
import * as THREE from "three"
import { ColladaLoader } from "three/examples/jsm/loaders/ColladaLoader.js"
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js"
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js"
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js"

export default function DNA3D() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let width = container.clientWidth
    let height = container.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 200)
    camera.position.set(0, 0, 24)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 0.5))
    const magentaLight = new THREE.PointLight(0xff3ec8, 12, 30)
    magentaLight.position.set(4, 6, 6)
    scene.add(magentaLight)
    const cyanLight = new THREE.PointLight(0x3ee8ff, 12, 30)
    cyanLight.position.set(-4, -2, 6)
    scene.add(cyanLight)
    const goldLight = new THREE.PointLight(0xffcf3e, 10, 30)
    goldLight.position.set(0, 4, -4)
    scene.add(goldLight)

    const dnaGroup = new THREE.Group()
    dnaGroup.rotation.z = -0.55
    dnaGroup.rotation.x = 1.1
    dnaGroup.rotation.y = 0.25
    scene.add(dnaGroup)

    const textureLoader = new THREE.TextureLoader()
    const albedoMap = textureLoader.load("/dna/textures/1001_albedo.jpg")
    albedoMap.colorSpace = THREE.SRGBColorSpace
    const normalMap = textureLoader.load("/dna/textures/1001_normal.png")

    const dnaMaterial = new THREE.MeshPhysicalMaterial({
      map: albedoMap,
      normalMap,
      roughness: 0.15,
      metalness: 0.3,
      iridescence: 1,
      iridescenceIOR: 1.3,
      iridescenceThicknessRange: [100, 400],
      emissive: new THREE.Color(0x1a0a2e),
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.95,
    })

    const loader = new ColladaLoader()
    loader.load("/dna/model.dae", (collada) => {
      if (!collada) return
      const model = collada.scene
      model.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          (child as THREE.Mesh).material = dnaMaterial
        }
      })

      const box = new THREE.Box3().setFromObject(model)
      const center = box.getCenter(new THREE.Vector3())
      const size = box.getSize(new THREE.Vector3())
      const maxDim = Math.max(size.x, size.y, size.z)
      const scale = 34 / maxDim

      model.scale.set(scale, scale, scale)
      model.position.sub(center.clone().multiplyScalar(scale))
      model.position.x += 3
      model.position.y += 6
      dnaGroup.add(model)
    })

    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 1.4, 0.7, 0.1)
    composer.addPass(bloomPass)

    const resizeObserver = new ResizeObserver(() => {
      width = container.clientWidth
      height = container.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      composer.setSize(width, height)
    })
    resizeObserver.observe(container)

    let frameId: number
    function animate() {
      frameId = requestAnimationFrame(animate)
      composer.render()
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      container.removeChild(renderer.domElement)
      renderer.dispose()
    }
  }, [])

  return <div ref={containerRef} className="w-full h-full" />
}