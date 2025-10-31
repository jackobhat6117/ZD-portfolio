"use client"

import Link from "next/link"
import { motion } from "framer-motion"

interface BlogPostClientProps {
  post: {
    title: string
    excerpt: string
    category: string
    date: string
    readTime: string
    content: string
  }
}

export function BlogPostClient({ post }: BlogPostClientProps) {
  return (
    <main>
      <motion.section
        className="py-20 px-6 border-b border-border"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-sm font-semibold text-accent uppercase tracking-wide">{post.category}</span>
            <span className="text-sm text-muted-foreground">{post.readTime}</span>
          </motion.div>
          <motion.h1
            className="serif-heading mb-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            {post.title}
          </motion.h1>
          <motion.p
            className="text-lg text-muted-foreground mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {post.date}
          </motion.p>
        </div>
      </motion.section>

      {/* Article Content */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto prose prose-invert">
          {post.content.split("\n\n").map((paragraph, index) => (
            <motion.p
              key={index}
              className="text-lg text-foreground/80 mb-6 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </section>

      {/* Back to Blog */}
      <section className="py-12 px-6 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ x: -5 }}
          >
            <Link href="/blog" className="text-accent font-medium hover:underline">
              ← Back to Blog
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
