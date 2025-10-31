"use client"

import { motion } from "framer-motion"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export default function ResumePage() {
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
      transition: { duration: 0.5 },
    },
  }

  return (
    <main>
      <PageHeader
        title="Resume & Credentials"
        description="A comprehensive overview of my professional experience and qualifications"
      />

      {/* Resume Content */}
      <section className="py-16 px-6 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="flex justify-between items-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="serif-subheading">Download My CV</h2>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="cta-button">Download PDF</Button>
            </motion.div>
          </motion.div>

          {/* Experience Section */}
          <motion.div
            className="mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h3
              className="font-semibold text-lg text-foreground mb-6 pb-3 border-b border-border"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Experience
            </motion.h3>
            <div className="space-y-8">
              {[
                {
                  title: "PR Strategist & Media Personality",
                  company: "Independent Practice",
                  period: "2020 - Present",
                  highlights: [
                    "Develop and execute comprehensive PR strategies for A-list clients",
                    "Lead media presence across multiple platforms and channels",
                    "Manage crisis communications and reputation building",
                    "Host live events and media appearances",
                  ],
                },
                {
                  title: "Senior Host & MC",
                  company: "Major Media Productions",
                  period: "2018 - 2020",
                  highlights: [
                    "Hosted 100+ live events and television segments",
                    "Managed audience engagement and real-time improvisation",
                    "Collaborated with production teams on content strategy",
                    "Built strong on-camera presence and viewer connection",
                  ],
                },
                {
                  title: "Voice-Over Artist & Producer",
                  company: "Broadcast & Media Studios",
                  period: "2015 - 2018",
                  highlights: [
                    "Produced 200+ professional voice-over projects",
                    "Worked across multiple languages and accents",
                    "Collaborated with clients on script interpretation",
                    "Developed technical production and audio editing skills",
                  ],
                },
              ].map((job, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  <h4 className="font-semibold text-foreground">{job.title}</h4>
                  <p className="text-sm text-accent mb-2">
                    {job.company} | {job.period}
                  </p>
                  <ul className="space-y-2">
                    {job.highlights.map((highlight, i) => (
                      <motion.li
                        key={i}
                        className="text-foreground/70 flex gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <span className="text-accent mt-1">▪</span>
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills Section */}
          <motion.div
            className="mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h3
              className="font-semibold text-lg text-foreground mb-6 pb-3 border-b border-border"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Core Competencies
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                ["Strategic Communication", "Media Relations", "Crisis Management"],
                ["Public Speaking", "Event Hosting", "Live Presentation"],
                ["Voice-Over Production", "Audio Engineering", "Script Interpretation"],
                ["Content Strategy", "Brand Development", "Audience Engagement"],
              ].map((skills, index) => (
                <motion.div
                  key={index}
                  className="space-y-2"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {skills.map((skill, i) => (
                    <motion.div
                      key={skill}
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <motion.span className="w-2 h-2 rounded-full bg-accent" whileHover={{ scale: 1.5 }} />
                      <span className="text-foreground">{skill}</span>
                    </motion.div>
                  ))}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h3
              className="font-semibold text-lg text-foreground mb-6 pb-3 border-b border-border"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Education
            </motion.h3>
            <div className="space-y-6">
              {[
                {
                  degree: "Master's in Communications",
                  institution: "University Name",
                  year: "2015",
                },
                {
                  degree: "Bachelor's in Mass Media",
                  institution: "University Name",
                  year: "2012",
                },
                {
                  degree: "Advanced Voice Training Certificate",
                  institution: "Specialized Institute",
                  year: "2014",
                },
              ].map((edu, index) => (
                <motion.div key={index} variants={itemVariants} whileHover={{ x: 8 }}>
                  <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                  <p className="text-sm text-muted-foreground">
                    {edu.institution} • {edu.year}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
