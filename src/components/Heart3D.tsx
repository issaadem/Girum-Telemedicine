"use client"
import { useEffect, useRef } from "react"
import * as THREE from "three"
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js"

export default function Heart3D() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let width = container.clientWidth
    let height = container.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 0, 16)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    container.appendChild(renderer.domElement)

    const heartGroup = new THREE.Group()
    heartGroup.rotation.set(0.1, 0.4, 0)
    scene.add(heartGroup)

    scene.add(new THREE.AmbientLight(0xffffff, 1.4))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4)
    keyLight.position.set(6, 10, 8)
    scene.add(keyLight)
    const rimLight = new THREE.DirectionalLight(0x5eead4, 1.4)
    rimLight.position.set(-8, 3, -3)
    scene.add(rimLight)

    let heartModel: THREE.Object3D | null = null
    let heartBaseScale = 1

    const textureLoader = new THREE.TextureLoader()
    const baseColorMap = textureLoader.load("/heart/textures/hart_UV_low01_BaseColor.hart_UV_low_defaultMat.png")
    baseColorMap.colorSpace = THREE.SRGBColorSpace
    const normalMap = textureLoader.load("/heart/textures/hart_UV_low01_Normal.hart_UV_low_defaultMat.png")
    const roughnessMap = textureLoader.load("/heart/textures/hart_UV_low01_Roughness.hart_UV_low_defaultMat.png")
    const metalnessMap = textureLoader.load("/heart/textures/hart_UV_low01_Metalness.hart_UV_low_defaultMat.png")

    const heartMaterial = new THREE.MeshPhysicalMaterial({
      map: baseColorMap,
      normalMap,
      normalScale: new THREE.Vector2(1.2, 1.2),
      roughnessMap,
      metalnessMap,
      roughness: 0.3,
      metalness: 0.04,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
    })

    const fbxLoader = new FBXLoader()
    fbxLoader.load("/heart/source/Heart.fbx", (fbx) => {
      fbx.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          (child as THREE.Mesh).material = heartMaterial
        }
      })
      const box = new THREE.Box3().setFromObject(fbx)
      const center = box.getCenter(new THREE.Vector3())
      const size = box.getSize(new THREE.Vector3())
      const maxDim = Math.max(size.x, size.y, size.z)
      const scale = 15 / maxDim
      heartBaseScale = scale
      fbx.scale.set(scale, scale, scale)
      fbx.position.sub(center.clone().multiplyScalar(scale))
      heartModel = fbx
      heartGroup.add(fbx)
    })

    const resizeObserver = new ResizeObserver(() => {
      width = container.clientWidth
      height = container.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    })
    resizeObserver.observe(container)

    const clock = new THREE.Clock()
    let frameId: number

    function animate() {
      frameId = requestAnimationFrame(animate)
      const time = clock.getElapsedTime()

      const bpm = 42
      const beatPeriod = 60 / bpm
      const phase = (time % beatPeriod) / beatPeriod
      let pulseFactor = 1.0
      if (phase < 0.08) pulseFactor = 1.0 + 0.025 * Math.sin((phase / 0.08) * Math.PI)
      else if (phase < 0.16) pulseFactor = 1.0 + 0.015 * Math.sin(((phase - 0.08) / 0.08) * Math.PI)

      if (heartModel) {
        const s = heartBaseScale * pulseFactor
        heartModel.scale.set(s, s * 1.02, s)
      }

      heartGroup.rotation.y = 0.4 + Math.sin(time * 0.25) * 0.35

      renderer.render(scene, camera)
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