"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { HeroScene } from "@/components/3d-hero-scene"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline()

    // Animate title with stagger
    if (titleRef.current) {
      tl.fromTo(
        titleRef.current.children,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
        },
        0,
      )
    }

    // Animate subtitle
    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        0.3,
      )
    }

    // Animate buttons
    if (buttonsRef.current) {
      tl.fromTo(
        buttonsRef.current.children,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out" },
        0.6,
      )
    }

    // Continuous floating animation
    gsap.to(subtitleRef.current, {
      y: -10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    })
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      <div className="text-center max-w-4xl mx-auto relative z-10">
        <div ref={titleRef} className="mb-6">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance">
            <span className="block">Koushik</span>
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
              Achar
            </span>
          </h1>
        </div>

        <div ref={subtitleRef}>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance">
            Full Stack Developer crafting beautiful, performant digital experiences with cutting-edge web technologies
          </p>
        </div>

        <div ref={buttonsRef} className="flex gap-4 justify-center flex-wrap">
          <a
            href="#projects"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2 hover:opacity-90 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            View My Work <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-border rounded-lg font-medium hover:bg-card transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Get In Touch
          </a>
        </div>

        <div className="mt-16 animate-bounce">
          <p className="text-muted-foreground text-sm mb-2">Scroll to explore</p>
          <div className="text-2xl">↓</div>
        </div>
      </div>
    </section>
  )
}
