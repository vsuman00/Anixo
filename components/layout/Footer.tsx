"use client";

import { motion } from "framer-motion";
import { COMPANY_NAME, SOCIAL_LINKS, NAV_LINKS } from "@/lib/constants";
import { Twitter, Linkedin, Github } from "lucide-react";

const socialIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Twitter,
  LinkedIn: Linkedin,
  GitHub: Github,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[200px] bg-blue-400/5 dark:bg-blue-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-foreground mb-4"
            >
              {COMPANY_NAME}
            </motion.div>
            <p className="text-muted-foreground mb-6">
              We build stunning, high-converting websites that drive real
              business growth.
            </p>

            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social, index) => {
                const IconComponent = socialIcons[social.name];

                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 rounded-lg glass border-blue-500/10 flex items-center justify-center text-muted-foreground hover:text-blue-500 hover:border-blue-500/30 transition-colors"
                  >
                    {IconComponent && <IconComponent className="w-5 h-5" />}
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-bold text-foreground mb-4"
            >
              Quick Links
            </motion.h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-blue-500 transition-colors"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-bold text-foreground mb-4"
            >
              Get In Touch
            </motion.h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>dev.vaibhav01@gmail.com</li>
              <li>+91 7760779474</li>
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-blue-500/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-muted-foreground text-sm">
            © {currentYear} {COMPANY_NAME}. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Made with <span className="text-blue-500">♥</span> in India
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
