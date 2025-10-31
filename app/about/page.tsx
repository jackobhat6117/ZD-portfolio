"use client"

import { motion } from "framer-motion"
import { PageHeader } from "@/components/page-header"
import { SocialLinks } from "@/components/social-links"

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <main>
      <PageHeader title="About Me" description="A story of communication, strategy, and authentic connection" />

      {/* Main Bio Section */}
      <section className="py-16 px-6 border-b border-border">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-12">
          {/* Left Column - Profile Image */}
          <motion.div
            className="md:col-span-1"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="aspect-square rounded-lg bg-muted flex items-center justify-center sticky top-24"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <div className="text-center">
                <motion.div
                  className="text-6xl mb-4"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3 }}
                >
                  📸
                </motion.div>
                <p className="text-sm text-muted-foreground">Professional portrait</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Biography */}
          <motion.div
            className="md:col-span-2 space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              {
                title: "The Beginning",
                text: "From my earliest days, I've been captivated by the power of storytelling. Whether through the spoken word, strategic communication, or media presence, I've dedicated my career to crafting narratives that resonate, inspire, and create meaningful connections.",
              },
              {
                title: "My Journey",
                text: "As a PR Strategist, I've worked with leading brands and public figures to develop communication strategies that build trust and drive impact. My role as a Media Personality has given me the platform to engage audiences authentically, while my work in voice-over artistry allows me to bring scripts to life with precision and emotion.",
              },
              {
                title: "What I Believe",
                text: "Great communication isn't just about what you say—it's about how you say it, why you say it, and the impact it creates. I believe in the marriage of strategic thinking and authentic storytelling, in meeting people where they are, and in using my skills to elevate voices and stories that matter.",
              },
            ].map((section, index) => (
              <motion.div key={index} variants={itemVariants}>
                <h2 className="serif-subheading mb-4">{section.title}</h2>
                <p className="text-lg text-foreground/80 leading-relaxed">{section.text}</p>
              </motion.div>
            ))}

            <motion.div className="pt-6" variants={itemVariants}>
              <p className="text-sm font-medium text-muted-foreground mb-4">Connect with me</p>
              <SocialLinks />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-6 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="serif-subheading mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Professional Timeline
          </motion.h2>

          <motion.div
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              {
                year: "2020-Present",
                role: "PR Strategist & Media Personality",
                description:
                  "Leading strategic communications for major brands and public figures. Developing integrated media strategies that combine traditional PR with digital presence.",
              },
              {
                year: "2018-2020",
                role: "Media Host & MC",
                description:
                  "Hosting live events, award ceremonies, and television segments. Building audience engagement through charismatic hosting and authentic storytelling.",
              },
              {
                year: "2015-2018",
                role: "Voice-Over Artist & Content Producer",
                description:
                  "Producing voice-over work for commercials, documentaries, and multimedia content. Developing vocal range and technical production skills.",
              },
              {
                year: "2010-2015",
                role: "Communications Foundation",
                description:
                  "Building foundational skills in public speaking, journalism, and media literacy. Developing passion for authentic communication.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex gap-8"
                variants={itemVariants}
                whileHover={{ x: 8 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
              >
                <div className="min-w-fit">
                  <p className="font-semibold text-accent text-sm">{item.year}</p>
                </div>
                <div className="pb-8 border-l border-border pl-8">
                  <h3 className="font-semibold text-lg text-foreground mb-2">{item.role}</h3>
                  <p className="text-foreground/70 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="serif-subheading mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Core Values
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              {
                title: "Authenticity",
                description: "Genuine connection and transparent communication in everything I do.",
              },
              {
                title: "Excellence",
                description: "Commitment to delivering the highest quality in every project and interaction.",
              },
              {
                title: "Strategy",
                description: "Thoughtful planning and intentional action to achieve meaningful results.",
              },
              {
                title: "Impact",
                description: "Focused on creating lasting change and value through communication.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                className="p-6 rounded-lg border border-border hover:border-accent transition-colors"
                variants={itemVariants}
                whileHover={{ y: -4, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
              >
                <h3 className="font-semibold text-lg text-foreground mb-3">{value.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
