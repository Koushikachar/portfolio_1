"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { useInView } from "react-intersection-observer"
import { Mail, Linkedin, Github, Twitter } from "lucide-react"

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const titleRef = useRef<HTMLHeadingElement>(null)
  const socialsRef = useRef<(HTMLAnchorElement | null)[]>([])
  const buttonRef = useRef<HTMLAnchorElement>(null)

  const socials = [
    { icon: Mail, label: "Email", href: "mailto:koushik@example.com" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
    { icon: Github, label: "GitHub", href: "https://github.com" },
    { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  ]

  useEffect(() => {
    if (!inView) return

    const tl = gsap.timeline()

    if (titleRef.current) {
      tl.fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0)
    }

    // Animate social icons with rotation
    gsap.fromTo(
      socialsRef.current.filter(Boolean),
      { opacity: 0, scale: 0, rotation: -180 },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out",
        delay: 0.2,
      },
    )

    // Animate CTA button
    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "back.out", delay: 0.5 },
      )
    }

    // Add hover animations to social icons
    socialsRef.current.forEach((social) => {
      if (!social) return
      social.addEventListener("mouseenter", () => {
        gsap.to(social, {
          scale: 1.3,
          backgroundColor: "rgba(34, 211, 238, 0.2)",
          duration: 0.3,
        })
      })
      social.addEventListener("mouseleave", () => {
        gsap.to(social, {
          scale: 1,
          backgroundColor: "transparent",
          duration: 0.3,
        })
      })
    })
  }, [inView])

  return (
    <section id="contact" className="py-20 px-4 relative">
      <div ref={ref} className="max-w-4xl mx-auto text-center">
        <h2 ref={titleRef} className="text-4xl md:text-5xl font-bold mb-6">
          Let's Connect
        </h2>

        <p className="text-lg text-muted-foreground mb-12">
          I'm always interested in hearing about new projects and opportunities. Whether you have a question or just
          want to say hi, feel free to reach out!
        </p>

        <div className="flex justify-center gap-6 mb-12 flex-wrap">
          {socials.map((social, idx) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                ref={(el) => {
                  socialsRef.current[idx] = el
                }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              >
                <Icon size={24} />
              </a>
            )
          })}
        </div>

        <a
          ref={buttonRef}
          href="mailto:koushik@example.com"
          className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          Send Me an Email
        </a>
      </div>
    </section>
  )
}
