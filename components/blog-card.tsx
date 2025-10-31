"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export function BlogCard({
  slug,
  title,
  excerpt,
  category,
  date,
  readTime,
  index = 0,
}: {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  index?: number
}) {
  return (
    <Link href={`/blog/${slug}`}>
      <motion.article
        className="group p-6 rounded-lg border border-border hover:border-accent hover:bg-secondary transition-all cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ y: -6, boxShadow: "0 20px 25px -5rgba(0, 0, 0, 0.1)" }}
      >
        <motion.div
          className="flex items-center gap-3 mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.1 }}
        >
          <span className="text-xs font-semibold text-accent uppercase tracking-wide">{category}</span>
          <span className="text-xs text-muted-foreground">{readTime}</span>
        </motion.div>
        <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-accent transition-colors">
          {title}
        </h3>
        <p className="text-foreground/70 text-sm mb-4 line-clamp-3 leading-relaxed">{excerpt}</p>
        <motion.div className="text-xs text-muted-foreground" initial={{ opacity: 0.7 }} whileHover={{ opacity: 1 }}>
          {date}
        </motion.div>
      </motion.article>
    </Link>
  )
}
