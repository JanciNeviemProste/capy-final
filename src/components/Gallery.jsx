const galleryItems = [
  {
    id: 1,
    src: 'https://source.unsplash.com/featured/600x600/?capybara,water',
    alt: 'Capybara sa kúpe vo vode',
    title: 'Vodné radovánky',
  },
  {
    id: 2,
    src: 'https://source.unsplash.com/featured/600x600/?capybara,grass',
    alt: 'Capybara jedáca trávu na lúke',
    title: 'Obedný čas',
  },
  {
    id: 3,
    src: 'https://source.unsplash.com/featured/600x600/?capybara,family',
    alt: 'Rodina capybár odpočívajúca spolu',
    title: 'Rodinná idylka',
  },
  {
    id: 4,
    src: 'https://source.unsplash.com/featured/600x600/?capybara,cute',
    alt: 'Roztomilá capybara zblízka',
    title: 'Portrét krásy',
  },
  {
    id: 5,
    src: 'https://source.unsplash.com/featured/600x600/?capybara,nature',
    alt: 'Capybara v prírodnom prostredí',
    title: 'V divočine',
  },
  {
    id: 6,
    src: 'https://source.unsplash.com/featured/600x600/?capybara,river',
    alt: 'Capybara pri rieke pri západe slnka',
    title: 'Západ slnka pri rieke',
  },
  {
    id: 7,
    src: 'https://source.unsplash.com/featured/600x600/?capybara,baby',
    alt: 'Malá capybara mláďa',
    title: 'Capybara mláďatko',
  },
  {
    id: 8,
    src: 'https://source.unsplash.com/featured/600x600/?capybara,friends',
    alt: 'Skupina capybár oddychujúcich pri vode',
    title: 'Priateľská skupina',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 lg:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Galéria Capybár
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Pozrite si tých úžasných tvorov v ich prirodzenom prostredí. Každá fotografia zachytáva ich jedinečný charakter.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="relative aspect-square overflow-hidden rounded-lg bg-gray-800 group cursor-pointer shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center px-4">
                  <span className="text-white font-semibold text-sm md:text-base text-center">
                    {item.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
