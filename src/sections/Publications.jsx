const Publications = () => {
  return (
    <section
      id="publications"
      className="section-padding scroll-mt-28"
      aria-labelledby="publications-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="hero-badge">
            <p>Books &amp; Writing</p>
          </div>
          <h2 id="publications-heading" className="font-semibold md:text-5xl text-3xl">
            Publications
          </h2>
        </div>

        <article className="card-border mt-10 md:mt-14 rounded-2xl p-5 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-8 md:gap-12 items-center">
          <a
            href="https://swingtrader.deividasstrole.com/"
            aria-label="Explore The Part-Time Swing Trader, 2027 Edition"
            className="block w-full max-w-[220px] mx-auto rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img
              src="https://swingtrader.deividasstrole.com/cover.png"
              alt="The Part-Time Swing Trader, 2027 Edition, by Deividas Strole"
              width="935"
              height="1210"
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-lg shadow-xl"
            />
          </a>

          <div className="min-w-0">
            <p className="text-sm text-white-50 mb-3">Author · 2026 · 87 pages</p>
            <h3 className="text-2xl md:text-3xl font-semibold leading-tight">
              The Part-Time Swing Trader — 2027 Edition
            </h3>
            <p className="mt-3 text-lg font-medium text-white-50">
              A Practical Guide for Busy People
            </p>
            <p className="mt-4 text-white-50 leading-relaxed">
              An educational guide to swing trading, market analysis, risk
              management and disciplined decision-making for busy professionals.
              The companion website includes interactive trading calculators,
              candlestick illustrations and downloadable trading templates.
            </p>
            <a
              href="https://swingtrader.deividasstrole.com/"
              className="mt-6 inline-flex items-center justify-center gap-3 rounded-lg bg-white text-black px-6 py-3 font-semibold hover:bg-white-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore the Book <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Publications;
