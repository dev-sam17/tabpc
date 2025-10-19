"use client"

import { useEffect, useRef } from "react"

const courses = [
  {
    title: "D. Pharma (Diploma in Pharmacy)",
    duration: "2 Years",
    description:
      "A comprehensive diploma program covering pharmaceutical sciences, drug formulation, and clinical practice.",
    highlights: [
      "Pharmaceutical Chemistry",
      "Pharmacology & Therapeutics",
      "Pharmacy Practice",
      "Clinical Pharmacy",
      "Hospital Pharmacy",
    ],
  },
  {
    title: "B. Pharma (Bachelor of Pharmacy)",
    duration: "4 Years",
    description: "An advanced degree program with in-depth knowledge of pharmaceutical sciences and research.",
    highlights: [
      "Advanced Pharmacology",
      "Pharmaceutical Analysis",
      "Medicinal Chemistry",
      "Pharmacokinetics",
      "Research Methodology",
    ],
  },
  {
    title: "M. Pharma (Master of Pharmacy)",
    duration: "2 Years",
    description: "Specialized postgraduate program for advanced pharmaceutical research and specialization.",
    highlights: [
      "Pharmaceutical Research",
      "Drug Development",
      "Quality Assurance",
      "Regulatory Affairs",
      "Thesis Work",
    ],
  },
]

export default function Courses() {
  const coursesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in-up")
        }
      },
      { threshold: 0.1 },
    )

    if (coursesRef.current) {
      observer.observe(coursesRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="courses" ref={coursesRef} className="py-20 bg-muted/30 opacity-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Programs</span>
          <h2 className="text-4xl font-bold text-foreground mt-2">Comprehensive Pharmacy Courses</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Choose from our range of accredited programs designed to build your pharmaceutical career
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-card rounded-xl border border-border p-8 hover:shadow-lg transition-all duration-300 hover:border-primary/50 group"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              <div className="mb-4">
                <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                  {course.duration}
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {course.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{course.description}</p>
              <div className="space-y-2 mb-6">
                {course.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
              <button className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground py-2 rounded-lg transition-all font-semibold">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
