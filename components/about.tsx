"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl sm:text-5xl font-bold mb-6 text-primary">
              Centerpoint<span className="text-lg font-medium text-muted-foreground text-secondary">studio</span>
            </h2>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              Sejak 2025, Centerpoint Studio dijalankan oleh dua pendiri yang berdedikasi memberdayakan pelaku usaha dan UMKM melalui solusi web tepat guna. 
              Kami percaya bisnis lokal layak mendapatkan platform digital yang kuat, terjangkau, dan berorientasi hasil—tanpa kerumitan atau biaya berlebihan.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Kami hadir sebagai mitra yang peduli, karena kesuksesan website Anda adalah pencapaian kami juga. 
              Setiap website dirancang dari nol dengan pendekatan personal, sehingga setiap fitur dan desain selaras dengan tujuan bisnis Anda. 
              Kami yakin setiap usaha memiliki cerita unik yang layak ditampilkan dengan cara terbaik.
            </p>
          </div>

          <motion.div
            className="relative h-90 rounded-2xl overflow-hidden glass-effect border border-primary/20"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Image
              src="/centerpointstudio-logo.png"
              alt="Centerpoint Studio office and team"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
