export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-12" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a
              href="#hero"
              className="text-xl font-bold text-white hover:text-blue-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
            >
              🐾 CapyWorld
            </a>
            <p className="text-gray-500 text-sm mt-2">
              Roztomilá stránka o capybarách
            </p>
          </div>

          <nav aria-label="Navigácia v päte">
            <ul className="flex flex-wrap justify-center gap-6" role="list">
              {[
                { label: 'Domov', href: '#hero' },
                { label: 'Galéria', href: '#gallery' },
                { label: 'Názory', href: '#testimonials' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md px-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="https://en.wikipedia.org/wiki/Capybara"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md p-2"
              aria-label="Viac o capybarách na Wikipédii (otvorí sa v novom okne)"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-600 text-sm">
            © {currentYear} CapyWorld. Vytvorené s láskou k capybarám 🐾
          </p>
        </div>
      </div>
    </footer>
  );
}
