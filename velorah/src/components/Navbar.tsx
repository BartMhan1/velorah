import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Home", active: true },
  { label: "Studio", active: false },
  { label: "About", active: false },
  { label: "Journal", active: false },
  { label: "Reach Us", active: false },
]

export function Navbar() {
  return (
    <nav className="relative z-10 flex flex-row items-center justify-between px-8 py-6 max-w-7xl mx-auto">
      <a
        href="#"
        className="text-3xl tracking-tight text-foreground"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        Velorah<sup className="text-xs">®</sup>
      </a>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href="#"
            className={`text-sm transition-colors ${
              link.active
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {link.label}
          </a>
        ))}
      </div>

      <Button
        variant="glass"
        className="rounded-full px-6 py-2.5 text-sm text-foreground hover:scale-[1.03] transition-transform h-auto"
      >
        Begin Journey
      </Button>
    </nav>
  )
}
