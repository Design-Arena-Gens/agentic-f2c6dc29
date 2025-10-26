const highlights = [
  {
    title: 'Curated Wine Cellar',
    description: 'Over 120 labels including Tuscan reserves and boutique Himalayan vineyards.',
    icon: '🍷'
  },
  {
    title: 'Kathmandu Skyline Terrace',
    description: 'Dine under the stars with panoramic views of the valley.',
    icon: '🌌'
  },
  {
    title: 'Chef\'s Table',
    description: 'Interactive seven-course degustation inspired by seasonal harvests.',
    icon: '👩‍🍳'
  }
];

export function ExperienceHighlights() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-6 md:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-ivory/10 bg-gradient-to-br from-ebony/90 to-mahogany/40 p-8 shadow-glow"
          >
            <span className="text-4xl" role="img" aria-label={item.title}>
              {item.icon}
            </span>
            <h3 className="mt-5 font-display text-2xl text-saffron">{item.title}</h3>
            <p className="mt-3 text-sm text-ivory/70">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
