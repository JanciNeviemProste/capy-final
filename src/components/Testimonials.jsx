const testimonials = [
  {
    id: 1,
    quote:
      'Capybary sú absolútne úžasné zvieratá! Keď som ich prvýkrát videl v zoo, bol som ohromený ich pokojnou a priateľskou povahou. Sú to skutočné ikony pokoja.',
    author: 'Martin Kováč',
    role: 'Zoológ, Bratislava',
    initials: 'MK',
    gradient: 'from-blue-500 to-purple-600',
  },
  {
    id: 2,
    quote:
      'Moja návšteva Amazónie by nebola kompletná bez stretnutia s capybarami. Tieto obrovské hlodavce sú napriek svojej veľkosti také jemné a láskyplné. Zmenili môj pohľad na prírodu!',
    author: 'Jana Novotná',
    role: 'Cestovateľka a fotografka',
    initials: 'JN',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 3,
    quote:
      'Capybary sú symbolom harmónie. Žijú v skupinách, starajú sa o seba navzájom a vítajú aj iné druhy zvierat. Mohli by sme sa od nich mnohé naučiť!',
    author: 'Peter Sloboda',
    role: 'Ochranár prírody',
    initials: 'PS',
    gradient: 'from-orange-500 to-red-600',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Čo hovoria nadšenci
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Prečítajte si skúsenosti ľudí, ktorých capybary navždy uchvátili svojou roztomilosťou a pokojnou povahou.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-8 shadow-md hover:shadow-lg hover:border-gray-600/50 transition-all duration-300 hover:scale-[1.02] flex flex-col"
            >
              {/* Quote icon */}
              <div className="text-blue-400 mb-4" aria-hidden="true">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Quote text */}
              <p className="italic text-lg text-gray-300 leading-relaxed flex-grow mb-6">
                {testimonial.quote}
              </p>

              <hr className="border-gray-700/50 mb-6" />

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                  aria-hidden="true"
                >
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-bold text-white">{testimonial.author}</div>
                  <div className="text-sm text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
