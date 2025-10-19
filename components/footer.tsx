export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">Rx</span>
              </div>
              <h3 className="font-bold text-lg">
                Tribal Amrit Baidyanath Pharmacy College
              </h3>
            </div>
            <p className="text-background/70 text-sm">
              Excellence in pharmaceutical education and healthcare training.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <a
                  href="#about"
                  className="hover:text-background transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#courses"
                  className="hover:text-background transition-colors"
                >
                  Courses
                </a>
              </li>
              <li>
                <a
                  href="#facilities"
                  className="hover:text-background transition-colors"
                >
                  Facilities
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-background transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Programs</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  D. Pharma
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  B. Pharma
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  M. Pharma
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Admissions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-background/20 rounded-lg flex items-center justify-center hover:bg-background/30 transition-colors"
              >
                f
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-background/20 rounded-lg flex items-center justify-center hover:bg-background/30 transition-colors"
              >
                𝕏
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-background/20 rounded-lg flex items-center justify-center hover:bg-background/30 transition-colors"
              >
                in
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <p className="text-center text-sm text-background/70">
            © 2025 Tribal Amrit Baidyanath Pharmacy College. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
