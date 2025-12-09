"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, cubicBezier } from "framer-motion"

export function Hero() {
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
      transition: { duration: 0.8, ease: cubicBezier(0.25, 0.1, 0.25, 1) },
    },
  }

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center relative overflow-hidden" id="hero">
      {/* Gradient Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -z-10" />

      <motion.div
        className="container mx-auto max-w-4xl text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants}>
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-primary rounded-full" />
            <span className="text-sm font-medium text-foreground/80">Welcome to Centerpoint Studio</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
        Wujudkan Bisnis <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#06d691] to-[#d8ff30]">Online Pertamamu.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
Kami menciptakan pengalaman digital yang luar biasa melalui pemasaran strategis, desain yang memukau, dan solusi pengembangan yang inovatif.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            className="bg-primary hover:bg-primary/90 text-accent font-semibold text-base h-12 px-8 rounded-full shadow-lg hover:shadow-xl transition-all"
            onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
          >
            Mulai Project Kamu <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
          onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
            variant="outline"
            className="text-base h-12 px-8 rounded-full border-2 border-primary text-primary hover:bg-primary/10 bg-transparent"
          >
            Lihat Pekerjaan Kami
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
