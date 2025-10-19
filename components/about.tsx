"use client";

import { useEffect, useRef } from "react";

export default function About() {
  const aboutRef = useRef<HTMLDivElement>(null);
  // const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in-up");
        }
      },
      { threshold: 0.1 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={aboutRef}
      className="py-20 bg-background opacity-0"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                About Us
              </span>
              <h2 className="text-4xl font-bold text-foreground mt-2">
                Shaping the Future of Pharmacy
              </h2>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Tribal Amrit Baidyanath Pharmacy College is a premier institution
              dedicated to providing world-class pharmaceutical education. We
              have trained thousands of competent pharmacists who are making a
              difference in healthcare.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Accredited Programs
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Recognized by national and state bodies
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Expert Faculty
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Experienced professionals with industry expertise
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Modern Infrastructure
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    State-of-the-art labs and learning facilities
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-3xl"></div>
            {/* <div className="relative bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border border-primary/10">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-5xl font-bold text-primary mb-2">
                    20+
                  </div>
                  <p className="text-muted-foreground">Years of Excellence</p>
                </div>
                <div className="h-px bg-border"></div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-primary mb-2">
                    5000+
                  </div>
                  <p className="text-muted-foreground">Graduates Placed</p>
                </div>
                <div className="h-px bg-border"></div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-primary mb-2">
                    98%
                  </div>
                  <p className="text-muted-foreground">Placement Rate</p>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
