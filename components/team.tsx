"use client"

import { motion, Variants } from "framer-motion"
import { Linkedin, Instagram, Mail } from "lucide-react"


export function Team() {
  const teamMembers = [
    {
        name : "Prasetyo Tri Utomo",
        role : "Founder, Front-end Developer",
        image : "/teams/pras.jpg",
        bio : " ",
        social : {
            linkedin : "https://www.linkedin.com/in/prasetyo-tri-utomo-b9a619382/",
            instagram : "https://www.instagram.com/prasetyotriu_6/",
            email : "prasetyotriutomo63@gmail.com"
        }
    },
    {
        name : "Dadang Prakoso",
        role : "Founder, back-end Developer",
        image : "/teams/dadang.jpg",
        bio : " ",
        social : {
            "linkedin" : "https://id.linkedin.com/in/dadang-prakoso-7ba711230",
            "instagram" : "https://www.instagram.com/da2ng7x/",
            "email" : "dadangprakoso7@gmail.com"
        }
    }
  ]
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section
      id="team"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-background/50 to-background"
    >
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-balance">
            Temui <span className="text-secondary">Tim</span> Kami
          </h2>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 justify-center max-w-2xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {teamMembers.map((member, index) => (
            <motion.div key={index} variants={itemVariants} className="group">
              <div className="glass rounded-2xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20 hover:border-accent/50 transition-all duration-300 h-full flex flex-col">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-accent/20 to-primary/20">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-secondary text-sm font-semibold mb-2">{member.role}</p>
                  <p className="text-foreground/70 text-sm mb-4 flex-grow">{member.bio}</p>

                  {/* Social Links */}
                  <div className="flex gap-3 pt-4 border-t border-white/10">
                    <a
                      href={member.social.linkedin}
                      className="text-foreground/60 hover:text-secondary transition-colors duration-300 p-2 rounded-lg hover:bg-accent/10"
                      aria-label="LinkedIn"
                      target="_blank"
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href={member.social.instagram}
                      className="text-foreground/60 hover:text-secondary transition-colors duration-300 p-2 rounded-lg hover:bg-accent/10"
                      aria-label="Instagram"
                      target="_blank"
                    >
                      <Instagram size={18} />
                    </a>
                    <a
                      href={`mailto: ${member.social.email}`}
                      className="text-foreground/60 hover:text-secondary transition-colors duration-300 p-2 rounded-lg hover:bg-accent/10"
                      aria-label="Email"
                      target="_blank"
                    >
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
