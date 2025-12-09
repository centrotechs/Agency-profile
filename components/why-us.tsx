"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Zap, Target } from "lucide-react"

const whyUsPoints = [
  {
    icon: CheckCircle2,
    title: "Hasil Terbukti",
    description: "Rekam jejak kami berbicara sendiri dengan penyampaian hasil yang terukur secara konsisten.",
  },
  {
    icon: Zap,
    title: "Eksekusi Cepat",
    description: "Metodologi Agile memastikan penyelesaian yang cepat tanpa mengorbankan kualitas.",
  },
  {
    icon: Target,
    title: "Fokus Strategis",
    description: "Setiap proyek selaras dengan tujuan bisnis dan posisi pasar Anda.",
  },
]

export function WhyUs() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="why-us" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold mb-6">
              Kenapa Memilih <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#06d691] to-[#d8ff30]">Centerpoint Studio?</span>
            </h2>
            <p className="text-lg text-foreground/60 mb-8 leading-relaxed">
Kami bukan sekadar agensi. Kami adalah mitra strategis Anda yang berkomitmen pada kesuksesan Anda. Pendekatan unik kami
menggabungkan kreativitas, strategi, dan teknologi untuk memberikan hasil yang luar biasa.
            </p>
          </motion.div>

          {/* Right Content - Points */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {whyUsPoints.map((point, idx) => {
              const Icon = point.icon
              return (
                <motion.div key={idx} className="flex gap-4" variants={itemVariants}>
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{point.title}</h3>
                    <p className="text-foreground/60 text-sm">{point.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
