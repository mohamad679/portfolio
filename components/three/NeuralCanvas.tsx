'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useEffect, useState } from 'react'
import * as THREE from 'three'
import GradientFallback from './GradientFallback'

// Seeded random number generator (mulberry32) for deterministic positions across renders/hydrations
function seededRandom(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Generate data outside component to avoid side effects during renders
function createInitialData(count: number) {
  const random = seededRandom(1337)
  const posArr: THREE.Vector3[] = []
  const velArr: THREE.Vector3[] = []
  for (let i = 0; i < count; i++) {
    posArr.push(
      new THREE.Vector3(
        (random() - 0.5) * 6, // [-3, 3]
        (random() - 0.5) * 4, // [-2, 2]
        (random() * -1.5)     // [-1.5, 0]
      )
    )
    velArr.push(
      new THREE.Vector3(
        (random() - 0.5) * 0.2,
        (random() - 0.5) * 0.2,
        (random() - 0.5) * 0.2
      )
    )
  }
  return { posArr, velArr }
}

function NeuralNetwork() {
  const instancedMeshRef = useRef<THREE.InstancedMesh>(null)
  const lineSegmentsRef = useRef<THREE.LineSegments>(null)
  
  const sphereGeoRef = useRef<THREE.SphereGeometry>(null)
  const nodeMatRef = useRef<THREE.MeshBasicMaterial>(null)
  const lineGeoRef = useRef<THREE.BufferGeometry>(null)
  const lineMatRef = useRef<THREE.LineBasicMaterial>(null)

  // Refs for tracking scroll and mouse
  const scrollYRef = useRef(0)
  const mouseXRef = useRef(0)
  const frameCounterRef = useRef(0)

  // Constants
  const count = 600
  const maxEdges = 1200

  // Animation states and arrays stored inside a stable ref, initialized inside useEffect
  const stateRef = useRef<{
    basePositions: THREE.Vector3[]
    velocities: THREE.Vector3[]
    positionsArray: Float32Array
    dummy: THREE.Object3D
    renderedPositions: THREE.Vector3[]
  } | null>(null)

  useEffect(() => {
    const { posArr, velArr } = createInitialData(count)
    const positionsArray = new Float32Array(maxEdges * 2 * 3)
    const dummy = new THREE.Object3D()
    
    // Pre-allocate Vector3 elements to avoid dynamic GC allocation within the R3F loop
    const rps: THREE.Vector3[] = []
    for (let i = 0; i < count; i++) {
      rps.push(new THREE.Vector3())
    }
    
    stateRef.current = {
      basePositions: posArr,
      velocities: velArr,
      positionsArray,
      dummy,
      renderedPositions: rps
    }

    if (lineGeoRef.current) {
      const attr = new THREE.BufferAttribute(positionsArray, 3)
      lineGeoRef.current.setAttribute('position', attr)
    }
  }, [count, maxEdges])

  useEffect(() => {
    const handleScroll = () => {
      scrollYRef.current = window.scrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    const handleMouseMove = (e: MouseEvent) => {
      mouseXRef.current = (e.clientX / window.innerWidth) * 2 - 1
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  useFrame(({ clock, camera }) => {
    const state = stateRef.current
    const instancedMesh = instancedMeshRef.current
    if (!state || !instancedMesh) return

    const delta = Math.min(clock.getDelta(), 0.05)
    
    // Scroll dispersion
    const dispersion = Math.min(scrollYRef.current / 400, 1)
    const nodeOpacity = 0.8 - dispersion * 0.5

    // Update material properties
    if (nodeMatRef.current) {
      nodeMatRef.current.opacity = nodeOpacity
    }

    const { basePositions, velocities, renderedPositions, dummy, positionsArray } = state

    for (let i = 0; i < count; i++) {
      const pos = basePositions[i]
      const vel = velocities[i]

      // Drift physics: position += velocity * delta
      pos.x += vel.x * delta
      pos.y += vel.y * delta
      pos.z += vel.z * delta

      // Boundary bounds check: reverse velocity
      if (pos.x < -3 || pos.x > 3) vel.x *= -1
      if (pos.y < -2 || pos.y > 2) vel.y *= -1
      if (pos.z < -1.5 || pos.z > 0) vel.z *= -1

      // Dispersion scale
      const renderX = pos.x * (1 + dispersion * 1.5)
      const renderY = pos.y * (1 + dispersion * 1.5)
      const renderZ = pos.z * (1 + dispersion * 1.5)
      
      const renderPos = renderedPositions[i]
      renderPos.set(renderX, renderY, renderZ)

      dummy.position.copy(renderPos)
      dummy.updateMatrix()
      instancedMesh.setMatrixAt(i, dummy.matrix)
    }

    instancedMesh.instanceMatrix.needsUpdate = true

    // Smooth camera drift + parallax
    const baseCamX = Math.sin(clock.elapsedTime * 0.05) * 0.3
    const mouseParallaxX = mouseXRef.current * 0.4
    camera.position.x += (baseCamX + mouseParallaxX - camera.position.x) * 0.05

    // Edge rebuild logic: every 2 frames for optimal CPU performance
    frameCounterRef.current++
    if (frameCounterRef.current % 2 === 0 && lineGeoRef.current) {
      let edgeIndex = 0
      
      // Clear line positions
      positionsArray.fill(0)

      for (let i = 0; i < count; i++) {
        const pi = renderedPositions[i]
        let connections = 0

        // Find neighbors
        for (let j = i + 1; j < count; j++) {
          if (connections >= 4) break
          if (edgeIndex >= maxEdges) break

          const pj = renderedPositions[j]
          
          // Optimization: use squared distance
          const distSq = pi.distanceToSquared(pj)
          const thresholdSq = 1.21 // 1.1 * 1.1 = 1.21

          if (distSq < thresholdSq) {
            const idx = edgeIndex * 6
            positionsArray[idx] = pi.x
            positionsArray[idx + 1] = pi.y
            positionsArray[idx + 2] = pi.z
            positionsArray[idx + 3] = pj.x
            positionsArray[idx + 4] = pj.y
            positionsArray[idx + 5] = pj.z
            edgeIndex++
            connections++
          }
        }
      }

      const posAttribute = lineGeoRef.current.getAttribute('position') as THREE.BufferAttribute
      if (posAttribute) {
        posAttribute.needsUpdate = true
        lineGeoRef.current.setDrawRange(0, edgeIndex * 2)
      }
    }
  })

  // Cleanup geometries & materials safely by capturing refs in local constants
  useEffect(() => {
    const sphereGeo = sphereGeoRef.current
    const nodeMat = nodeMatRef.current
    const lineGeo = lineGeoRef.current
    const lineMat = lineMatRef.current
    return () => {
      sphereGeo?.dispose()
      nodeMat?.dispose()
      lineGeo?.dispose()
      lineMat?.dispose()
    }
  }, [])

  return (
    <>
      <instancedMesh
        ref={instancedMeshRef}
        args={[undefined, undefined, count]}
      >
        <sphereGeometry ref={sphereGeoRef} args={[0.012, 5, 5]} />
        <meshBasicMaterial
          ref={nodeMatRef}
          color="#a78bfa"
          transparent
          opacity={0.8}
          depthWrite={false}
        />
      </instancedMesh>
      <lineSegments ref={lineSegmentsRef}>
        <bufferGeometry ref={lineGeoRef} />
        <lineBasicMaterial
          ref={lineMatRef}
          color="#818cf8"
          transparent
          opacity={0.07}
          depthWrite={false}
        />
      </lineSegments>
    </>
  )
}

export default function NeuralCanvas() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Show static fallback during SSR and hydration check
  if (isMobile === null || isMobile) {
    return <GradientFallback />
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 75 }}
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100vh', zIndex: 0, pointerEvents: 'none' }}
      gl={{ alpha: true, antialias: true }}
      dpr={Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2)}
    >
      <NeuralNetwork />
    </Canvas>
  )
}
