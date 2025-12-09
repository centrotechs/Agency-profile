"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"
import { CheckCircle2, AlertCircle } from "lucide-react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
    service: "general",
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      setError("Please fill in all fields")
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email")
      return
    }

    // Mock submission
    setSubmitted(true)
    setTimeout(() => {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
        service: "general",
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <span className="text-sm text-red-700">{error}</span>
        </div>
      )}

      {submitted && (
        <div className="flex items-center gap-3 p-4 bg-primary/10 border border-primary/20 rounded-lg">
          <CheckCircle2 className="w-5 h-5 text-primary" />
          <span className="text-sm text-foreground">Thank you! We'll be in touch soon.</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          className="bg-background border-border placeholder:text-foreground/40"
          disabled={submitted}
        />
        <Input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          className="bg-background border-border placeholder:text-foreground/40"
          disabled={submitted}
        />
      </div>

      <Input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        className="bg-background border-border placeholder:text-foreground/40"
        disabled={submitted}
      />

      <select
        name="service"
        value={formData.service}
        onChange={handleChange}
        className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50"
        disabled={submitted}
      >
        <option value="general">Select a Service</option>
        <option value="marketing">Digital Marketing</option>
        <option value="design">Creative Design</option>
        <option value="development">Web Development</option>
        <option value="branding">Branding</option>
        <option value="other">Other</option>
      </select>

      <Textarea
        name="message"
        placeholder="Tell us about your project..."
        value={formData.message}
        onChange={handleChange}
        rows={5}
        className="bg-background border-border placeholder:text-foreground/40 resize-none"
        disabled={submitted}
      />

      <Button
        type="submit"
        className="w-full bg-primary hover:bg-primary/90 text-accent font-semibold h-12 rounded-lg"
        disabled={submitted}
      >
        {submitted ? "Message Sent!" : "Send Message"}
      </Button>
    </motion.form>
  )
}
