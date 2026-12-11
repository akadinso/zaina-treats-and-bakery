const exploreLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Visit", href: "#visit" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3">
        <div>
          <p className="text-base font-semibold text-foreground">
            Zaina Treats &amp; Bakery
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Handcrafted cakes, cookies, and pastries, baked fresh every
            morning.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-foreground">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-foreground">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>123 Sweet Lane, Sugar City, ST 12345</li>
            <li>hello@zainatreats.com</li>
            <li>(555) 123-4567</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-muted-foreground sm:px-6">
          &copy; 2026 Zaina Treats &amp; Bakery. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
