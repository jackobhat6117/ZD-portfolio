"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { SocialLinks } from "@/components/social-links"
import { AnimatePresence } from "framer-motion"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
      setSubmitted(false)
    }, 3000)
  }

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
        title="Let's Connect"
        description="I'd love to hear from you. Whether it's a collaboration, consultation, or just to say hello."
      />

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h2
              className="font-semibold text-lg text-foreground mb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              Contact Information
            </motion.h2>

            <motion.div className="space-y-8">
              {[
                { label: "Email", value: "hello@zewotir.com", href: "mailto:hello@zewotir.com", icon: "✉️" },
                { label: "Phone", value: "+1 (234) 567-890", href: "tel:+1234567890", icon: "📞" },
                { label: "Location", value: "Addis Ababa, Ethiopia", icon: "📍" },
              ].map((item, index) => (
                <motion.div key={index} variants={itemVariants} whileHover={{ x: 4 }}>
                  <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">{item.label}</h3>
                  {item.href ? (
                    <motion.a
                      href={item.href}
                      className="text-foreground hover:text-accent transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      {item.value}
                    </motion.a>
                  ) : (
                    <p className="text-foreground">{item.value}</p>
                  )}
                </motion.div>
              ))}

              <motion.div variants={itemVariants}>
                <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-4">Connect on Social</h3>
                <SocialLinks />
              </motion.div>

              <motion.div variants={itemVariants}>
                <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">Booking</h3>
                <p className="text-sm text-foreground/80 mb-3">
                  For event hosting, speaking engagements, or collaboration inquiries
                </p>
                <motion.a
                  href="#"
                  className="text-accent font-medium hover:underline inline-block"
                  whileHover={{ x: 5 }}
                >
                  Schedule a Consultation →
                </motion.a>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2
              className="font-semibold text-lg text-foreground mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
            >
              Send me a Message
            </motion.h2>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="p-6 rounded-lg border border-accent bg-accent/5"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <p className="text-lg text-foreground mb-2">Thank you for reaching out!</p>
                  <p className="text-foreground/70">
                    I'll get back to you as soon as possible. In the meantime, feel free to connect with me on social
                    media.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { name: "name", type: "text", placeholder: "Your name", label: "Name" },
                      { name: "email", type: "email", placeholder: "your@email.com", label: "Email" },
                    ].map((field, index) => (
                      <motion.div
                        key={field.name}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <label className="block text-sm font-medium text-foreground mb-2">{field.label}</label>
                        <motion.input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name as keyof typeof formData]}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors"
                          placeholder={field.placeholder}
                          whileFocus={{ boxShadow: "0 0 0 3px rgba(200, 175, 100, 0.1)" }}
                        />
                      </motion.div>
                    ))}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { name: "phone", type: "tel", placeholder: "+1 (234) 567-890", label: "Phone (Optional)" },
                      {
                        name: "subject",
                        type: "select",
                        label: "Subject",
                        options: [
                          "Collaboration",
                          "Speaking Engagement",
                          "Voice-Over Project",
                          "PR Consulting",
                          "Other Inquiry",
                        ],
                      },
                    ].map((field, index) => (
                      <motion.div
                        key={field.name}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: (index + 2) * 0.1 }}
                      >
                        <label className="block text-sm font-medium text-foreground mb-2">{field.label}</label>
                        {field.type === "select" ? (
                          <motion.select
                            name={field.name}
                            value={formData[field.name as keyof typeof formData]}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors"
                            whileFocus={{ boxShadow: "0 0 0 3px rgba(200, 175, 100, 0.1)" }}
                          >
                            <option value="">Select a subject</option>
                            {field.options?.map((option) => (
                              <option key={option} value={option.toLowerCase()}>
                                {option}
                              </option>
                            ))}
                          </motion.select>
                        ) : (
                          <motion.input
                            type={field.type}
                            name={field.name}
                            value={formData[field.name as keyof typeof formData]}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors"
                            placeholder={field.placeholder}
                            whileFocus={{ boxShadow: "0 0 0 3px rgba(200, 175, 100, 0.1)" }}
                          />
                        )}
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <motion.textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors resize-none"
                      placeholder="Tell me about your project or inquiry..."
                      whileFocus={{ boxShadow: "0 0 0 3px rgba(200, 175, 100, 0.1)" }}
                    />
                  </motion.div>

                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                    <Button type="submit" className="cta-button w-full md:w-auto" asChild={false}>
                      Send Message
                    </Button>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Additional Sections */}
      <section className="py-16 px-6 border-t border-border bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="serif-subheading mb-12 text-center"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Other Ways to Connect
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              {
                icon: "📅",
                title: "Schedule a Call",
                description: "Book a 30-minute consultation call to discuss your needs",
                link: "Book Now",
              },
              {
                icon: "📧",
                title: "Newsletter",
                description: "Subscribe to my newsletter for insights on PR and media",
                link: "Subscribe",
              },
              {
                icon: "📱",
                title: "Social Media",
                description: "Follow me on social media for daily updates and insights",
                link: "Follow",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-lg border border-border text-center hover:border-accent transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
              >
                <motion.div
                  className="text-4xl mb-4"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2.5, delay: index * 0.2 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                <motion.a
                  href="#"
                  className="text-accent font-medium hover:underline inline-block"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {item.link} →
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            className="serif-subheading mb-12 text-center"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Frequently Asked Questions
          </motion.h2>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              {
                q: "What services do you offer?",
                a: "I offer PR strategy consulting, media hosting and MC services, professional voice-over work, and personal branding guidance.",
              },
              {
                q: "How can I book you for an event?",
                a: "You can contact me directly through this form or schedule a consultation call. Include details about your event, expected audience, and timeline.",
              },
              {
                q: "Do you offer voice-over in multiple languages?",
                a: "Yes, I provide professional voice-over services in English and Amharic, with native speaker proficiency for both.",
              },
              {
                q: "What's your typical turnaround time?",
                a: "Turnaround times vary depending on the project scope. For most projects, I provide a timeline during the initial consultation.",
              },
              {
                q: "Can I use content from your blog commercially?",
                a: "Blog content is provided for personal educational use. For commercial use or reproductions, please contact me for permission and licensing terms.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="pb-6 border-b border-border last:border-b-0"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 8 }}
              >
                <h3 className="font-semibold text-foreground mb-3">{faq.q}</h3>
                <p className="text-foreground/70 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
