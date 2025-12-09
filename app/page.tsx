"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
// import { Services } from "@/components/services"
import { Portfolio } from "@/components/portfolio"
import { Testimonials } from "@/components/testimonials"
import { WhyUs } from "@/components/why-us"
import { About } from "@/components/about"
// import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"
// import { motion } from "framer-motion"
import { Team } from "@/components/team"
import { Pricing } from "@/components/pricing"
import { Addon } from "@/components/add-on"

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <About />
        {/* <Services /> */}
        <Team />
        <WhyUs />
        <Pricing />
        <Addon />
        <Portfolio />
        <Testimonials />

        {/* Contact Section
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-2xl">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-5xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-lg text-foreground/60">
                Let's discuss your project and how we can help transform your vision into reality.
              </p>
            </motion.div>

            <div className="glass rounded-2xl p-8 sm:p-12">
              <ContactForm />
            </div>
          </div>
        </section> */}
      </main>
      <Footer />
    </>
  )
}
