"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, Phone, Calendar, ArrowLeft } from "lucide-react";
import Link from "next/link";
import {
  COMPANY_NAME,
  WHATSAPP_NUMBER,
  CAL_COM_USERNAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SOCIAL_LINKS,
} from "@/lib/constants";
import Button from "@/components/ui/Button";
import Footer from "@/components/layout/Footer";
import { Twitter, Linkedin, Github } from "lucide-react";

// Map social network names to their icons
const socialIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Twitter,
  LinkedIn: Linkedin,
  GitHub: Github,
};

const contactOptions = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Chat with us instantly",
    action: "Start Chat",
    color: "from-green-500/20 to-green-600/10",
    borderColor: "border-green-500/30",
    iconColor: "text-green-400",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(34,197,94,0.3)]",
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "I want website services"
    )}`,
  },
  {
    icon: Mail,
    title: "Email",
    description: CONTACT_EMAIL,
    action: "Send Email",
    color: "from-blue-500/20 to-blue-600/10",
    borderColor: "border-blue-500/30",
    iconColor: "text-blue-400",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(59,130,246,0.3)]",
    href: `mailto:${CONTACT_EMAIL}?subject=Website Services Inquiry`,
  },
  {
    icon: Phone,
    title: "Phone",
    description: CONTACT_PHONE,
    action: "Call Now",
    color: "from-purple-500/20 to-purple-600/10",
    borderColor: "border-purple-500/30",
    iconColor: "text-purple-400",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]",
    href: `tel:${CONTACT_PHONE.replace(/\s/g, "")}`,
  },
  {
    icon: Calendar,
    title: "Book a Call",
    description: "Schedule a free consultation",
    action: "Book Now",
    color: "from-accent/20 to-accent/10",
    borderColor: "border-accent/30",
    iconColor: "text-accent",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(255,107,107,0.3)]",
    href: `https://cal.com/${CAL_COM_USERNAME}/30min`,
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen relative">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[150px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-accent/15 rounded-full blur-[120px]"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10">
        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
        </motion.div>

        {/* Hero Section */}
        <section className="pt-16 pb-12 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium mb-6"
              >
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                We&apos;re here to help
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white">
                Get in{" "}
                <span className="text-accent relative">
                  Touch
                  <motion.span
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-accent/50 rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  />
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
                Have a project in mind or just want to say hello? We&apos;d love
                to hear from you. Choose your preferred way to connect with{" "}
                {COMPANY_NAME}.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Options Grid */}
        <section className="py-12 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {contactOptions.map((option, index) => (
                <motion.a
                  key={option.title}
                  href={option.href}
                  target={option.title === "Phone" ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`
                    group relative overflow-hidden
                    bg-linear-to-br ${option.color}
                    backdrop-blur-xl rounded-2xl p-6
                    border ${option.borderColor}
                    transition-all duration-300
                    ${option.hoverGlow}
                  `}
                >
                  {/* Glass reflection */}
                  <div className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />

                  <div className="relative z-10 flex items-start gap-4">
                    <div
                      className={`
                        w-14 h-14 rounded-xl 
                        bg-white/10 border border-white/10
                        flex items-center justify-center
                        ${option.iconColor}
                        group-hover:scale-110 transition-transform duration-300
                      `}
                    >
                      <option.icon className="w-6 h-6" />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {option.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-3">
                        {option.description}
                      </p>
                      <span
                        className={`
                          inline-flex items-center gap-2
                          text-sm font-medium ${option.iconColor}
                          group-hover:gap-3 transition-all duration-300
                        `}
                      >
                        {option.action}
                        <span className="group-hover:translate-x-1 transition-transform">
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Social Links Section */}
        <section className="py-12 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="max-w-xl mx-auto text-center"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Follow Us</h2>
              <div className="flex justify-center gap-4">
                {SOCIAL_LINKS.map((social, index) => {
                  const IconComponent = socialIcons[social.name];
                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,107,107,0.2)]"
                    >
                      {IconComponent && <IconComponent className="w-5 h-5" />}
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden text-center">
                {/* Glass reflection */}
                <div className="absolute inset-0 bg-linear-to-br from-accent/5 via-transparent to-blue-500/5 pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent/30 to-transparent" />

                <div className="relative z-10">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                    Ready to Start Your Project?
                  </h2>
                  <p className="text-gray-400 mb-8">
                    Let&apos;s discuss how we can help bring your vision to
                    life.
                  </p>
                  <Button
                    onClick={() =>
                      window.open(
                        `https://cal.com/${CAL_COM_USERNAME}/30min`,
                        "_blank"
                      )
                    }
                    size="lg"
                  >
                    Book a Free Consultation
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer spacer */}
        <div className="h-12" />
      </div>

      <Footer />
    </main>
  );
}
