"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PageHeader } from "@/components/page-header"
import { PortfolioItem } from "@/components/portfolio-item"
import { GalleryGrid } from "@/components/gallery-grid"

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("all")

  const portfolioItems = [
    {
      id: 1,
      category: "Media Hosting",
      title: "Award Ceremony Host",
      description:
        "Hosted prestigious industry awards ceremony with 500+ attendees. Led live segments, managed transitions, and engaged audience.",
      image: "🎤",
      filter: "hosting",
    },
    {
      id: 2,
      category: "Voice-Over",
      title: "Commercial Campaign",
      description:
        "Produced voice-over for major commercial campaign across broadcast and digital platforms. Multi-language recording.",
      image: "🎙️",
      filter: "voiceover",
    },
    {
      id: 3,
      category: "PR Strategy",
      title: "Brand Launch Campaign",
      description:
        "Developed and executed comprehensive PR strategy for product launch. Generated 50+ media placements.",
      image: "📢",
      filter: "pr",
    },
    {
      id: 4,
      category: "Event MC",
      title: "Corporate Conference",
      description:
        "Served as Master of Ceremonies for 3-day corporate conference. Managed keynote transitions and audience engagement.",
      image: "🎭",
      filter: "hosting",
    },
    {
      id: 5,
      category: "Voice-Over",
      title: "Documentary Narration",
      description:
        "Narrated full-length documentary series. Provided emotional depth and authentic storytelling throughout.",
      image: "🎬",
      filter: "voiceover",
    },
    {
      id: 6,
      category: "PR Strategy",
      title: "Crisis Communication",
      description:
        "Managed crisis communication for high-profile client. Developed response strategy and media coordination.",
      image: "🛡️",
      filter: "pr",
    },
    {
      id: 7,
      category: "Media Appearance",
      title: "Television Interview Series",
      description:
        "Appeared on major television networks discussing media trends and industry insights. Regular contributor.",
      image: "📺",
      filter: "media",
    },
    {
      id: 8,
      category: "Sketch Art",
      title: "Original Artwork Collection",
      description: "Portfolio of original sketches and drawings. Personal artistic expression and visual storytelling.",
      image: "🎨",
      filter: "art",
    },
    {
      id: 9,
      category: "YouTube Features",
      title: "Video Content Series",
      description:
        "Created and hosted video series featuring media commentary and behind-the-scenes content. 10K+ subscribers.",
      image: "▶️",
      filter: "youtube",
    },
  ]

  const filters = [
    { id: "all", label: "All Work" },
    { id: "hosting", label: "Hosting & MC" },
    { id: "voiceover", label: "Voice-Over" },
    { id: "pr", label: "PR Strategy" },
    { id: "media", label: "Media" },
    { id: "art", label: "Artwork" },
    { id: "youtube", label: "YouTube" },
  ]

  const filtered =
    activeFilter === "all" ? portfolioItems : portfolioItems.filter((item) => item.filter === activeFilter)

  return (
    <main>
      <PageHeader
        title="Portfolio"
        description="A collection of my featured works across media, PR, voice-over, and creative projects"
      />

      {/* Filter Section */}
      <section className="py-12 px-6 border-b border-border">
        <div className="max-w-6xl mx-auto">
          <motion.h3
            className="font-semibold text-foreground mb-6"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Filter by Category
          </motion.h3>
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {filters.map((filter, index) => (
              <motion.button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-lg border transition-all ${
                  activeFilter === filter.id
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border hover:border-accent text-foreground"
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {filter.label}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <GalleryGrid>
              {filtered.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <PortfolioItem
                    title={item.title}
                    category={item.category}
                    description={item.description}
                    image={item.image}
                    index={index}
                  />
                </motion.div>
              ))}
            </GalleryGrid>
          </AnimatePresence>
        </div>
      </section>

      {/* Voice-Over Samples Section */}
      <section id="voiceover" className="py-16 px-6 border-t border-border bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="serif-subheading mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Voice-Over Samples
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              {
                title: "Commercial Voice - English",
                description: "Upbeat, professional tone suitable for product commercials and advertisements.",
              },
              {
                title: "Documentary Narration - English",
                description: "Deep, authoritative narration for documentary and educational content.",
              },
              {
                title: "Commercial Voice - Amharic",
                description: "Native speaker proficiency for Amharic language commercial projects.",
              },
              {
                title: "Character Voice Work",
                description: "Range of character voices and accents for animation and creative projects.",
              },
            ].map((sample, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-lg border border-border hover:border-accent transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
              >
                <h3 className="font-semibold text-foreground mb-2">{sample.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{sample.description}</p>
                <div className="bg-muted rounded p-4 flex items-center justify-center">
                  <motion.button
                    className="text-sm font-medium text-accent hover:text-accent/80 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    ▶ Play Sample
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sketch Gallery Section */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="serif-subheading mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Original Artwork
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.05 }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="aspect-square rounded-lg bg-muted border border-border hover:border-accent transition-all flex items-center justify-center cursor-pointer group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.08, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
              >
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  <div className="text-5xl mb-2">🎨</div>
                  <p className="text-xs text-muted-foreground">Artwork {i + 1}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
