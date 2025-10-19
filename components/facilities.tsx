"use client"

import { useEffect, useRef } from "react"

const facilities = [
  {
    icon: "🔬",
    title: "Modern Laboratories",
    description:
      "State-of-the-art pharmaceutical labs equipped with advanced analytical instruments and research facilities.",
  },
  {
    icon: "📚",
    title: "Digital Library",
    description: "Comprehensive collection of pharmaceutical journals, textbooks, and online resources for research.",
  },
  {
    icon: "🏥",
    title: "Hospital Pharmacy",
    description: "In-house hospital pharmacy for practical training and clinical experience in real-world settings.",
  },
  {
    icon: "💻",
    title: "Computer Labs",
    description: "Advanced computing facilities for pharmaceutical informatics and data analysis training.",
  },
  {
    icon: "🎓",
    title: "Seminar Halls",
    description: "Modern auditoriums and seminar halls for lectures, workshops, and academic events.",
  },
  {
    icon: "🏃",
    title: "Sports & Recreation",
    description: "Complete sports facilities and recreational areas for student wellness and development.",
  },
]

export default function Facilities() {
  const facilitiesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in-up")
        }
      },
      { threshold: 0.1 },
    )

    if (facilitiesRef.current) {
      observer.observe(facilitiesRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="facilities" ref={facilitiesRef} className="py-20 bg-background opacity-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Campus Facilities</span>
          <h2 className="text-4xl font-bold text-foreground mt-2">World-Class Infrastructure</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Everything you need for an exceptional learning experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="bg-card rounded-xl border border-border p-8 hover:shadow-lg transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 group"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{facility.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {facility.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{facility.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
