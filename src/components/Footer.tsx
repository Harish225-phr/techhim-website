import { Link } from "react-router-dom";
import { Linkedin, Instagram, Mail, MapPin, ArrowUpRight } from "lucide-react";

const logoImg = "/image.png";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-card/50">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 h-40 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[100px]" />

      <div className="container relative mx-auto px-4 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link to="/" className="mb-5 inline-block">
              <img
                src={logoImg}
                alt="TechHim Solutions"
                className="h-10 w-auto transition-transform duration-300 hover:scale-105"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Building powerful digital solutions for modern businesses.
              We help companies grow with innovative technology.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://www.linkedin.com/in/techhim-solutions"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/50 text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.instagram.com/techhim"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/50 text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-5 font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {[
                { label: "Home", path: "/" },
                { label: "Harish Parihar (CEO)", path: "/harish-parihar" },
                { label: "Software Solution Himachal", path: "/softwer-soltion-himachal" },
                { label: "Pay Per Call (USA)", path: "/pay-per-call" },
                { label: "Services", path: "/services" },
                { label: "Industries", path: "/industries" },
                { label: "Portfolio", path: "/portfolio" },
                { label: "About", path: "/about" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                  <ArrowUpRight size={12} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Contact Info
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:harish@techhim.online"
                className="group flex items-start gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail size={16} className="mt-0.5 shrink-0 text-primary/70" />
                harish@techhim.online
              </a>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={16} className="mt-0.5 shrink-0 text-primary/70" />
                <span>Office No. 8, #620, Motiaz Royal Business Park, Zirakpur, Punjab 140603</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          © 2026 TechHim Solutions. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
