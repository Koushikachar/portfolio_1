"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { useInView } from "react-intersection-observer"

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const containerRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<(HTMLDivElement | null)[]>([])

  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion", "GSAP"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "API Design", "REST", "GraphQL"],
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "Docker", "Vercel", "AWS", "Figma", "CI/CD", "GitHub Actions"],
    },
  ]

  useEffect(() => {
    if (!inView || !containerRef.current) return

    gsap.fromTo(
      skillsRef.current.filter(Boolean),
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out",
      },
    )

    // Hover animation setup
    skillsRef.current.forEach((card) => {
      if (!card) return
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -10,
          boxShadow: "0 20px 40px rgba(34, 211, 238, 0.2)",
          duration: 0.3,
        })
      })
      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          boxShadow: "0 0px 0px rgba(34, 211, 238, 0)",
          duration: 0.3,
        })
      })
    })
  }, [inView])

  return (
    <section id="skills" className="py-20 px-4">
      <div ref={ref} className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Skills & Expertise</h2>

        <div ref={containerRef} className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={category.title}
              ref={(el) => {
                skillsRef.current[idx] = el
              }}
              className="bg-card rounded-lg p-6 border border-border hover:border-accent transition-colors duration-300"
            >
              <h3 className="text-xl font-bold mb-4 text-primary">{category.title}</h3>
              <div className="space-y-2">
                {category.skills.map((skill) => (
                  <p key={skill} className="text-muted-foreground hover:text-accent transition-colors duration-200">
                    • {skill}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
