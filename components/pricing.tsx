"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import pricingData from "@/data/pricing.json";
import { PricingPlan } from "@/types/pricing";

const pricingPlans: PricingPlan[] = pricingData;

// Auto Teks WA
const handleChoose = (plan: PricingPlan) => {
  const phoneNumber = "6285745286987";

  const featuresList = plan.features
    .map((feature) => `${feature.included ? "-" : "x"} ${feature.text}`)
    .join("\n");

  const message = `
Halo, saya tertarik dengan paket *${plan.name}* dari layanan Anda.

Berikut adalah detail yang saya lihat:

*Deskripsi Paket*
${plan.description}

*Harga Paket*
${plan.price}

*Fitur yang Termasuk*
${featuresList}

Saya ingin mengetahui informasi lebih lanjut mengenai paket ini dan proses selanjutnya. 
Mohon bantuannya ya. Terima kasih!
`;

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  window.open(url, "_blank");
};

// Auto Text Whatsapp free consultation
const handleChooseConsultation = () => {
  const phoneNumber = "6285745286987";
  const message = "Saya ingin melakukan konsultasi apakah bisa?";

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  window.open(url, "_blank");
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-balance">
            Harga Transaparant untuk Setiap Anggaran
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Bingung pilih paket yang mana? konsultasikan gratis dengan kami dan
            Pilih paket yang sesuai dengan kebutuhanmu.
          </p>
          <Button
            className="bg-primary hover:bg-primary/90 text-accent font-medium mt-3"
            onClick={() => handleChooseConsultation()}
          >
            Konsultasi Gratis
          </Button>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative rounded-2xl transition-all duration-300 ${
                plan.highlighted
                  ? "glass-bright border border-accent/50 shadow-2xl scale-105"
                  : "glass border border-foreground/10 hover:border-accent/30"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-accent to-primary px-4 py-1 rounded-full text-sm font-semibold text-background">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Header */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-foreground/60 text-sm mb-6">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">{plan.price}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  onClick={() => handleChoose(plan)}
                  className={`w-full mb-8 font-semibold transition-all duration-300 cursor-pointer ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-primary to-accent hover:shadow-lg text-background"
                      : "bg-foreground/10 hover:bg-foreground/20 text-foreground"
                  }`}
                >
                  {plan.cta}
                </Button>

                {/* Divider */}
                <div className="border-t border-foreground/10 mb-8" />

                <div className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      )}

                      <span
                        className={`text-sm ${
                          feature.included
                            ? "text-foreground/80"
                            : "text-foreground/40 line-through"
                        }`}
                      >
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
