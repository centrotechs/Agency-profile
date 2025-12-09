"use client";

import { motion } from "framer-motion";
import addOnData from "@/data/addOn.json";
import { addOn } from "@/types/addOn";

const addOns: addOn[] = addOnData;
export function Addon() {
  return (
    <section id="add-on" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          <div className="text-center mb-12">
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">
              Layanan Tambahan
            </h3>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Tingkatkan paketmu dengan layanan tambahan pilihanmu
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {addOns.map((addon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="glass rounded-xl p-6 border border-foreground/10 hover:border-primary/30 transition-all duration-300">
                <h4 className="font-semibold text-foreground mb-3">
                  {addon.name}
                </h4>
                <p className="text-2xl font-bold text-primary border-2 border-primary bg-gradient-to-r from-primary/10 to-transparent px-4 py-2 rounded-xl inline-block">
                  {addon.price}
                </p>

                <p className="text-[9px] text-secondary mt-2">
                  {addon.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
