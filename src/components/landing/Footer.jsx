import { Globe, MessageCircle, Camera, Send, Video } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const resources = ["Documentation", "Help Center", "FAQ", "Blog"];

  const socialIcons = [Globe, MessageCircle, Camera, Send, Video];

  return (
    <footer className="bg-[#071735] px-5 py-12 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-15 w-15 items-center justify-center rounded-xl">
              <img
                src="/logo-images/logo1.png"
                alt="Student-Management-Sytem Logo"
              />
            </div>

            <div>
              <h2 className="text-xl font-extrabold">EduSphere</h2>
              <p className="text-[10px] text-blue-200">
                Smart Education Platform
              </p>
            </div>
          </a>

          <p className="mt-5 max-w-xs text-sm leading-6 text-blue-100/70">
            Empowering education with intelligent solutions for a brighter
            future.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-sm font-extrabold">Quick Links</h3>

          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm text-blue-100/70 transition hover:text-white"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="mb-5 text-sm font-extrabold">Resources</h3>

          <ul className="space-y-3">
            {resources.map((resource) => (
              <li key={resource}>
                <a
                  href="#contact"
                  className="text-sm text-blue-100/70 transition hover:text-white"
                >
                  {resource}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="mb-5 text-sm font-extrabold">Follow Us</h3>

          <div className="flex flex-wrap gap-3">
            {socialIcons.map((Icon, index) => (
              <a
                key={index}
                href="#contact"
                aria-label={`Social media ${index + 1}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:bg-white hover:text-[#071735]"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-blue-100/60 sm:flex-row">
        <p>© {new Date().getFullYear()} EduSphere. All rights reserved.</p>

        <div className="flex gap-3">
          <a href="#contact" className="hover:text-white">
            Privacy Policy
          </a>

          <span>|</span>

          <a href="#contact" className="hover:text-white">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
