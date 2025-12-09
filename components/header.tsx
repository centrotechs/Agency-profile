"use client"

import { useState } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const navItems = [
    { label: "Portfolio", href: "#portfolio" },
    { label: "Testimoni", href: "#testimonials" },
  ]

  const dropdownItemsAbout = [
    { label: "Tentang Kami", href: "#about" },
    { label: "Team", href: "#team" },
    { label: "Kenapa Kami", href: "#why-us" },
  ]
  const dropdownItemsPricing = [
    { label: "Paket Kami", href: "#pricing" },
    { label: "Layanan Tambahan", href: "#add-on" },
  ]

  // Auto Text Whatsapp free consultation
  const handleChoose = () => {
    const phoneNumber = "6285745286987";
    const message = "Saya ingin melakukan konsultasi apakah bisa?";

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank")
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-baseline gap-1">
          <a className="text-2xl font-bold text-primary cursor-pointer" href="#hero">Centerpoint <span className="text-sm font-medium text-muted-foreground text-secondary">Studio</span> </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {/* Desktop Dropdown About */}
          <div className="relative group">
            <button className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors flex items-center gap-1">
              Siapa Kami
              <ChevronDown size={16} className="transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
              {dropdownItemsAbout.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Desktop Dropdown Pricing  */}
          <div className="relative group">
            <button className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors flex items-center gap-1">
              Harga
              <ChevronDown size={16} className="transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
              {dropdownItemsPricing.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Desktop Navigation Link */}
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            className="bg-primary hover:bg-primary/90 text-accent font-medium"
            onClick={() => handleChoose()}
          >
            Konsultasi Gratis
          </Button>
        </div>


        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b md:hidden">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                            {/* Mobile Dropdown */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors flex items-center justify-between"
                >
                  Siapa Kami
                  <ChevronDown 
                    size={16} 
                    className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} 
                  />
                </button>
                {isDropdownOpen && (
                  <div className="pl-4 flex flex-col gap-2 border-l border-border">
                    {dropdownItemsAbout.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="text-sm font-medium text-foreground/60 hover:text-primary transition-colors"
                        onClick={() => {
                          setIsOpen(false)
                          setIsDropdownOpen(false)
                        }}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
                            {/* Mobile Dropdown Harga */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors flex items-center justify-between"
                >
                  Harga
                  <ChevronDown 
                    size={16} 
                    className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} 
                  />
                </button>
                {isDropdownOpen && (
                  <div className="pl-4 flex flex-col gap-2 border-l border-border">
                    {dropdownItemsPricing.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="text-sm font-medium text-foreground/60 hover:text-primary transition-colors"
                        onClick={() => {
                          setIsOpen(false)
                          setIsDropdownOpen(false)
                        }}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Navigation Link */}
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button
                className="bg-primary hover:bg-primary/90 text-accent font-medium w-full"
                onClick={() => {
                  setIsOpen(false)
                  handleChoose()
                }}
              >
               Konsultasi Gratis
              </Button>

              
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
