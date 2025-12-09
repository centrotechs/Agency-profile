"use client";

import { Mail, Phone, MapPin, Instagram } from "lucide-react";
import { motion } from "framer-motion";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/centerpoint_studio8/",
      label: "Instagram",
    },
  ];

  const footerLinks = [
    { label: "Tentang Kami", href: "#about" },
    { label: "Harga", href: "#pricing" },
    { label: "Kenapa Kami?", href: "#why-us" },
    // { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    // { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-accent text-accent-foreground pt-20 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-2xl font-bold text-secondary">
                Centerpoint
              </span>
              <span className="text-sm font-medium text-accent-foreground/80">
                Studio
              </span>
            </div>
            <p className="text-sm text-accent-foreground/70">
              Transforming businesses through innovative digital solutions.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-accent-foreground/70 hover:text-secondary transition-colors scroll-smooth"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-accent-foreground/70">
                <Mail className="w-4 h-4 text-secondary" />
                <a
                  href="mailto:hello@centerpoint.studio"
                  className="hover:text-secondary transition-colors"
                >
                  centerpointstudio1@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-accent-foreground/70">
                <Phone className="w-4 h-4 text-secondary" />
                <a
                  href="https://wa.me/6285855434096"
                  className="hover:text-secondary transition-colors"
                >
                  +62 857-4528-6987
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-accent-foreground/70">
                <MapPin className="w-4 h-4 text-secondary" />
                <span>Surabaya,Indonesia</span>
              </li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-secondary/20 hover:bg-secondary/30 flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-5 h-5 text-secondary" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent-foreground/10 pt-8 mt-8">
          <motion.p
            className="text-center text-sm text-accent-foreground/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            &copy; {currentYear} Centerpoint Studio. All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
