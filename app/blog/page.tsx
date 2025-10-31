"use client"

import { motion } from "framer-motion"
import { PageHeader } from "@/components/page-header"
import { BlogCard } from "@/components/blog-card"

const blogPosts = [
  {
    slug: "power-of-authentic-storytelling",
    title: "The Power of Authentic Storytelling in PR",
    excerpt:
      "In a world saturated with messaging, authenticity has become the ultimate currency. Discover how genuine narratives can transform your brand and build lasting connections with your audience.",
    category: "PR Strategy",
    date: "October 15, 2024",
    readTime: "5 min read",
  },
  {
    slug: "mastering-the-art-of-public-speaking",
    title: "Mastering the Art of Public Speaking",
    excerpt:
      "Public speaking is a skill that can be learned and mastered. From stage presence to managing anxiety, here's what I've discovered through years of hosting and presenting.",
    category: "Communication",
    date: "October 8, 2024",
    readTime: "6 min read",
  },
  {
    slug: "voice-over-industry-insights",
    title: "What I've Learned from Voice-Over Work",
    excerpt:
      "Voice-over is more than just reading scripts. It's about bringing emotion, intention, and authenticity to every word you speak.",
    category: "Voice-Over",
    date: "September 30, 2024",
    readTime: "4 min read",
  },
  {
    slug: "navigating-media-landscape",
    title: "Navigating the Modern Media Landscape",
    excerpt:
      "The media industry is evolving faster than ever. Here's how creators and communicators can stay relevant and build meaningful impact.",
    category: "Media Commentary",
    date: "September 22, 2024",
    readTime: "7 min read",
  },
  {
    slug: "building-personal-brand",
    title: "Building an Authentic Personal Brand",
    excerpt:
      "Your personal brand is more than a logo and social media presence. It's a reflection of your values, expertise, and the unique value you bring.",
    category: "Personal Branding",
    date: "September 15, 2024",
    readTime: "6 min read",
  },
  {
    slug: "crisis-communication-lessons",
    title: "Crisis Communication: Lessons from the Field",
    excerpt:
      "When things go wrong, communication strategy becomes critical. Here's what I've learned about managing challenging situations effectively.",
    category: "PR Strategy",
    date: "September 8, 2024",
    readTime: "5 min read",
  },
]

export default function BlogPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <main>
      <PageHeader
        title="Blog"
        description="Insights on PR strategy, media communication, storytelling, and professional growth"
      />

      {/* Featured Post */}
      <section className="py-16 px-6 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="serif-subheading mb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Featured Article
          </motion.h2>
          <motion.article
            className="p-8 rounded-lg border border-accent bg-accent/5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ boxShadow: "0 20px 25px -5rgba(200, 175, 100, 0.2)" }}
          >
            <motion.div
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-sm font-semibold text-accent uppercase tracking-wide">{blogPosts[0].category}</span>
              <span className="text-sm text-muted-foreground">{blogPosts[0].readTime}</span>
            </motion.div>
            <h3 className="serif-subheading mb-4">{blogPosts[0].title}</h3>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">{blogPosts[0].excerpt}</p>
            <motion.div
              className="flex items-center justify-between"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-sm text-muted-foreground">{blogPosts[0].date}</p>
              <motion.a
                href={`/blog/${blogPosts[0].slug}`}
                className="text-accent font-medium hover:underline"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                Read Article →
              </motion.a>
            </motion.div>
          </motion.article>
        </div>
      </section>

      {/* All Posts Grid */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="serif-subheading mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            All Articles
          </motion.h2>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {blogPosts.slice(1).map((post, index) => (
              <BlogCard
                key={post.slug}
                slug={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                category={post.category}
                date={post.date}
                readTime={post.readTime}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
