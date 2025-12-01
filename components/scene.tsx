"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Stars, PerspectiveCamera } from "@react-three/drei"
import { useRef } from "react"
import type * as THREE from "three"

function FloatingShape({
  position,
  color,
  speed,
}: { position: [number, number, number]; color: string; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x += 0.01 * speed
    meshRef.current.rotation.y += 0.015 * speed
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={color} wireframe />
      </mesh>
    </Float>
  )
}

function TorusKnot({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.1
  })

  return (
    <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        <torusKnotGeometry args={[0.8, 0.2, 100, 16]} />
        <meshStandardMaterial color="#8b5cf6" wireframe opacity={0.5} transparent />
      </mesh>
    </Float>
  )
}

export default function Scene() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full opacity-50">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />

        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <FloatingShape position={[-4, 2, -5]} color="#3b82f6" speed={1} />
        <FloatingShape position={[4, -2, -5]} color="#ec4899" speed={1.5} />
        <TorusKnot position={[0, 0, -8]} />

        <fog attach="fog" args={["#000", 5, 30]} />
      </Canvas>
    </div>
  )
}
