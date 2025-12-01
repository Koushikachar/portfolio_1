"use client"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Stars, Environment } from "@react-three/drei"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import type * as THREE from "three"

function FloatingShape() {
  const meshRef = useRef<THREE.Group>(null)

  useEffect(() => {
    if (!meshRef.current) return

    // GSAP animation for floating and rotating
    gsap.to(meshRef.current.rotation, {
      x: Math.PI * 2,
      y: Math.PI * 2,
      duration: 8,
      repeat: -1,
      ease: "none",
    })

    gsap.to(meshRef.current.position, {
      y: Math.sin(Date.now() * 0.001) * 0.5,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    })
  }, [])

  return (
    <group ref={meshRef}>
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[1, 4]} />
        <meshStandardMaterial color="#22d3ee" wireframe={true} emissive="#22d3ee" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[3, 2, -2]}>
        <octahedronGeometry args={[0.8]} />
        <meshStandardMaterial color="#fbbf24" wireframe={true} emissive="#fbbf24" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-3, -1, -1]}>
        <tetrahedronGeometry args={[0.7]} />
        <meshStandardMaterial color="#a78bfa" wireframe={true} emissive="#a78bfa" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <Stars radius={100} depth={50} count={500} factor={4} saturation={0} />
      <FloatingShape />
      <Environment preset="studio" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
    </Canvas>
  )
}
