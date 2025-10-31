"use client"

import { motion } from "framer-motion"

export function PortfolioItem({
  title,
  category,
  description,
  image,
  link,
  index = 0,
}: {
  title: string
  category: string
  description: string
  image: string
  link?: string
  index?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-lg border border-border hover:border-accent transition-all"
    >
      <motion.div
        className="aspect-video bg-muted flex items-center justify-center overflow-hidden"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="text-6xl"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
        >
          {image}
        </motion.div>
      </motion.div>
      <div className="p-6 bg-card">
        <motion.div
          className="text-xs font-semibold text-accent mb-2 uppercase tracking-wide"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.2 }}
        >
          {category}
        </motion.div>
        <h3 className="font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{description}</p>
        {link && (
          <motion.a
            href={link}
            className="text-sm font-medium text-accent hover:underline inline-block"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            View Project →
          </motion.a>
        )}
      </div>
    </motion.div>
  )
}
