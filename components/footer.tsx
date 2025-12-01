"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null)
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    if (!footerRef.current) return

    gsap.fromTo(
      footerRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        },
      },
    )
  }, [])

  return (
    <footer ref={footerRef} className="bg-secondary/30 border-t border-border py-8 px-4 mt-20">
      <div className="max-w-6xl mx-auto text-center text-muted-foreground text-sm">
        <p>© {currentYear} Koushik Achar. All rights reserved. Built with Next.js, Three.js, GSAP, and Tailwind CSS.</p>
      </div>
    </footer>
  )
}
