"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { useInView } from "react-intersection-observer"
import { ExternalLink, Github } from "lucide-react"

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const projectsRef = useRef<(HTMLDivElement | null)[]>([])

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with real-time inventory management, secure payments, and admin dashboard.",
      tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
      links: { github: "#", demo: "#" },
    },
    {
      title: "AI Task Manager",
      description:
        "Intelligent task management app powered by AI for smart scheduling, priority handling, and team collaboration.",
      tags: ["React", "Node.js", "OpenAI API", "MongoDB"],
      links: { github: "#", demo: "#" },
    },
    {
      title: "Real-time Analytics Dashboard",
      description:
        "Live analytics platform with real-time data visualization, custom reporting, and interactive charts.",
      tags: ["Next.js", "WebSockets", "Chart.js", "PostgreSQL"],
      links: { github: "#", demo: "#" },
    },
    {
      title: "3D Portfolio Website",
      description: "Interactive 3D portfolio with Three.js, GSAP animations, and smooth scroll effects.",
      tags: ["Next.js", "Three.js", "GSAP", "Tailwind CSS"],
      links: { github: "#", demo: "#" },
    },
  ]

  useEffect(() => {
    if (!inView) return

    gsap.fromTo(
      projectsRef.current.filter(Boolean),
      { opacity: 0, y: 60, rotationX: 10 },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1,
        stagger: 0.15,
        ease: "back.out",
      },
    )

    // Interactive hover effects
    projectsRef.current.forEach((card) => {
      if (!card) return

      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -20,
          boxShadow: "0 30px 60px rgba(34, 211, 238, 0.15)",
          borderColor: "rgba(34, 211, 238, 0.5)",
          duration: 0.3,
        })
      })

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          boxShadow: "0 0px 0px rgba(0, 0, 0, 0)",
          borderColor: "rgba(255, 255, 255, 0.1)",
          duration: 0.3,
        })
      })
    })
  }, [inView])

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-b from-transparent via-card/20 to-transparent">
      <div ref={ref} className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              ref={(el) => {
                projectsRef.current[idx] = el
              }}
              className="bg-card rounded-lg p-8 border border-border transition-all duration-300 hover:border-accent"
            >
              <h3 className="text-2xl font-bold mb-3 text-foreground">{project.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-accent/15 text-accent rounded-full text-sm font-medium hover:bg-accent/25 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.links.github}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-200 group"
                >
                  <Github size={18} className="group-hover:scale-110 transition-transform" /> Code
                </a>
                <a
                  href={project.links.demo}
                  className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-200 group"
                >
                  <ExternalLink size={18} className="group-hover:scale-110 transition-transform" /> Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
