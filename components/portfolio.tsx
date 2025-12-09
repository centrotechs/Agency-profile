"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { ProjectModal } from "./project-modal"
import portfolioData from "@/data/portfolioItems.json";
import { PortfolioItem } from "@/types/portfolio";

const portfolioItems: PortfolioItem[] = portfolioData;
export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const projectsPerPage = 6
  const totalPages = Math.ceil(portfolioItems.length / projectsPerPage)

  const startIndex = (currentPage - 1) * projectsPerPage
  const endIndex = startIndex + projectsPerPage
  const displayedProjects = portfolioItems.slice(startIndex, endIndex)

  const handleProjectClick = (project: PortfolioItem) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
      const portfolioElement = document.getElementById("portfolio")
      if (portfolioElement) {
        window.scrollTo({ top: portfolioElement.offsetTop - 100, behavior: "smooth" })
      }
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
      const portfolioElement = document.getElementById("portfolio")
      if (portfolioElement) {
        window.scrollTo({ top: portfolioElement.offsetTop - 100, behavior: "smooth" })
      }
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 },
    },
  }

  return (
    <>
      <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold mb-4">Portfolio Kami</h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Menunjukan proyek-proyek terbaru dan kisah sukses kami.
            </p>
          </motion.div>

          {/* Portfolio Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {displayedProjects.map((item, idx) => (
              <motion.div
                key={idx}
                className={`group bg-gradient-to-br ${item.color} rounded-2xl p-8 border border-white/10 cursor-pointer min-h-64 flex flex-col justify-between`}
                variants={itemVariants}
                whileHover="hover"
                onClick={() => handleProjectClick(item)}
              >
                <div>
                  <div className="inline-block px-3 py-1 bg-primary/20 rounded-full mb-4">
                    <span className="text-xs font-semibold text-primary">{item.category}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-foreground/60 text-sm">{item.description}</p>
                </div>
                <div className="inline-flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity mt-4">
                  <span className="text-sm font-semibold">View Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {totalPages > 1 && (
            <motion.div
              className="flex items-center justify-center gap-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-white/20 hover:bg-primary/20 hover:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 rounded-lg font-semibold transition-all ${
                      currentPage === page
                        ? "bg-primary text-background"
                        : "border border-white/20 hover:border-primary hover:bg-primary/10"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-white/20 hover:bg-primary/20 hover:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Next page"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} project={selectedProject} />
    </>
  )
}
