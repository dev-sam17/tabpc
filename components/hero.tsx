"use client"

import { useEffect, useRef } from "react"

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in-up")
        }
      },
      { threshold: 0.1 },
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={heroRef}
      className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center pt-20 opacity-0"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          Excellence in <span className="text-primary">Pharmaceutical</span> Education
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Empowering future pharmacists with cutting-edge knowledge, practical skills, and ethical values to serve
          healthcare with distinction.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105 font-semibold">
            Apply Now
          </button>
          <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary/5 transition-all font-semibold">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
