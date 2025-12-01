"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useInView } from "react-intersection-observer"

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!inView || !sectionRef.current) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top center",
        end: "center center",
        scrub: 1,
      },
    })

    if (titleRef.current) {
      gsap.fromTo(titleRef.current, { opacity: 0, x: -100 }, { opacity: 1, x: 0, duration: 1, ease: "power3.out" })
    }

    if (textRef.current) {
      gsap.fromTo(
        textRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.2 },
      )
    }
  }, [inView])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-4 bg-gradient-to-b from-transparent via-card/30 to-transparent"
    >
      <div ref={ref} className="max-w-4xl mx-auto">
        <h2 ref={titleRef} className="text-4xl md:text-5xl font-bold mb-12">
          About Me
        </h2>

        <div ref={textRef} className="space-y-6">
          <p className="text-lg text-muted-foreground leading-relaxed hover:text-foreground transition-colors duration-300">
            I'm a passionate full-stack developer dedicated to creating exceptional digital experiences that blend
            thoughtful design with robust engineering. My passion lies at the intersection of technology and user
            experience, where I craft solutions that are not only visually stunning but also highly performant and
            accessible.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed hover:text-foreground transition-colors duration-300">
            With expertise spanning modern web technologies, I've had the opportunity to contribute to diverse
            projects—from cutting-edge startups to established organizations. I believe in writing clean, maintainable
            code and continuously pushing the boundaries of what's possible on the web.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed hover:text-foreground transition-colors duration-300">
            When I'm not coding, you can find me exploring new technologies, contributing to open source, or discussing
            the latest trends in web development with the community.
          </p>
        </div>
      </div>
    </section>
  )
}
