"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: index * 0.1,
      ease: "easeOut",
    },
  }),
  hover: {
    y: -5,
    transition: { duration: 0.3 },
  },
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-16 pb-24 px-6 bg-gradient-to-b from-background via-background to-secondary/5">
        <motion.div className="max-w-4xl mx-auto" variants={containerVariants} initial="hidden" animate="visible">
          <motion.div
            className="mb-8 inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30"
            variants={itemVariants}
          >
            <p className="text-sm font-medium text-accent">Welcome to my creative hub</p>
          </motion.div>

          <motion.h1 className="serif-heading mb-6 text-foreground leading-tight" variants={itemVariants}>
            Zewotir Desalegn Alemu
          </motion.h1>

          <motion.p className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed" variants={itemVariants}>
            PR Strategist • Media Personality • Voice-Over Artist
          </motion.p>

          <motion.p className="text-lg text-foreground/80 mb-12 max-w-3xl leading-relaxed" variants={itemVariants}>
            Crafting narratives that connect people, purpose, and possibility. I bring strategic vision, authentic
            storytelling, and charismatic presence to every project—whether speaking on stage, leading media
            initiatives, or lending my voice to compelling content.
          </motion.p>

          <motion.div className="flex flex-wrap gap-4" variants={itemVariants}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/portfolio">
                <Button className="cta-button">View My Work</Button>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/contact">
                <Button variant="outline" className="px-8 py-3 bg-transparent">
                  Get in Touch
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Links Section */}
      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="serif-subheading mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Explore My World
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "📸", title: "Portfolio", description: "Featured works and projects", href: "/portfolio" },
              {
                icon: "🎙️",
                title: "Voice-Over",
                description: "Professional voice samples",
                href: "/portfolio#voiceover",
              },
              { icon: "✍️", title: "Blog", description: "Insights on media and PR", href: "/blog" },
              { icon: "📄", title: "Resume", description: "Experience and credentials", href: "/resume" },
            ].map((item, index) => (
              <Link key={item.title} href={item.href}>
                <motion.div
                  className="group p-6 rounded-lg border border-border hover:border-accent hover:bg-secondary transition-all cursor-pointer"
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="text-4xl mb-4"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    {item.icon}
                  </motion.div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tagline Section */}
      <section className="py-20 px-6 bg-primary text-primary-foreground">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-3xl md:text-4xl font-serif font-bold leading-tight">
            The art of communication meets the science of strategy.
          </p>
        </motion.div>
      </section>
    </main>
  )
}
