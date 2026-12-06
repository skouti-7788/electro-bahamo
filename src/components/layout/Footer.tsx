import Link from "next/link";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <Link
              href="/"
              className="rounded-sm text-lg font-bold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-hover"
            >
              Electro <span className="text-orange-800">Bahamo</span>
            </Link>
            <p className="mt-3 text-sm leading-6 text-muted">
              A simple catalog of smartphones, with clear specifications and
              helpful product details.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {navigationLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="rounded-sm text-sm font-medium text-muted transition-colors hover:text-orange-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-hover"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-8 border-t border-border pt-5 text-sm text-muted">
          &copy; {currentYear} Electro Bahamo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
