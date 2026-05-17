import { motion } from "motion/react";
import { Heart, Github, Linkedin, Mail, ExternalLink, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden">
      {/* Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <motion.div
              className="flex items-center gap-3 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              {/* Logo with same gradient */}
              <div className="relative">
                <svg
                  width="50"
                  height="50"
                  viewBox="0 0 200 200"
                  className="relative z-10"
                >
                  <defs>
                    <linearGradient id="footerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60a5fa" />
                      <stop offset="100%" stopColor="#a78bfa" />
                    </linearGradient>
                  </defs>
                  
                  <path
                    d="M 40 60 L 40 140 M 40 60 L 70 60 Q 90 60 90 80 Q 90 100 70 100 L 40 100 M 70 100 L 90 140"
                    stroke="url(#footerGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  
                  <path
                    d="M 110 140 L 110 60 L 160 140 L 160 60"
                    stroke="url(#footerGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Rahul Nagpure
                </div>
                <p className="text-gray-400 text-sm mt-1">
                  Data Analyst | Developer | Master Student
                </p>
              </div>
            </motion.div>
            <p className="text-gray-400 text-sm max-w-md leading-relaxed">
              Transforming data into actionable insights and building intelligent
              solutions that drive real-world impact.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {[
                { icon: Github, href: "https://github.com/rahuln25", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Mail, href: "mailto:rahulnagpure.code@gmail.com", label: "Email" },
                { icon: ExternalLink, href: "https://rahuln25.github.io/", label: "Portfolio" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 hover:border-blue-400/50 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon size={18} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
            <div className="flex flex-col gap-3">
              {["Home", "About", "Education", "Skills", "Projects", "Contact"].map(
                (link) => (
                  <motion.button
                    key={link}
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-left text-sm flex items-center gap-2 group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="w-0 h-0.5 bg-blue-400 group-hover:w-4 transition-all duration-300" />
                    {link}
                  </motion.button>
                )
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Get in Touch</h3>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:rahulnagpure.code@gmail.com"
                className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-2 group"
              >
                <Mail size={16} className="flex-shrink-0" />
                <span className="break-all">rahulnagpure.code@gmail.com</span>
              </a>
              <a
                href="https://rahuln25.github.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-2"
              >
                <ExternalLink size={16} className="flex-shrink-0" />
                <span>rahuln25.github.io</span>
              </a>
              <div className="text-gray-400 text-sm mt-2">
                Available for Remote Work
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2026 Rahul Nagpure. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              Built with <Heart size={16} className="text-red-500" fill="currentColor" /> and
              creativity using <span className="text-blue-400">React</span> & <span className="text-purple-400">Tailwind CSS</span>
            </p>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <motion.button
          onClick={scrollToTop}
          className="absolute bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-blue-500/50 transition-all"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} className="text-white" />
        </motion.button>
      </div>
    </footer>
  );
}