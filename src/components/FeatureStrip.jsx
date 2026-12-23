import { FEATURE_PILLARS } from '../data/siteData';

export default function FeatureStrip() {
  return (
    <section aria-label="Core capabilities" className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3">
        {FEATURE_PILLARS.map((pillar, index) => (
          <div
            key={pillar.id}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="group relative flex min-h-[290px] flex-col items-center justify-center overflow-hidden px-6 py-8 text-center sm:min-h-[320px] sm:px-8"
          >
            <img
              src={pillar.bgImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className={`absolute inset-0 transition-opacity duration-300 ${pillar.overlayClass}`} />

            <div className="relative z-10 flex max-w-md flex-col items-center">
              <div className="flex size-16 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105 sm:size-20">
                <img
                  src={pillar.icon}
                  alt=""
                  aria-hidden="true"
                  className="size-8 object-contain sm:size-9"
                />
              </div>

              <h2 className="mt-4 text-lg font-bold tracking-wide text-white sm:text-xl">
                {pillar.title}
              </h2>

              <p className="mt-2.5 text-sm font-medium leading-relaxed text-white/95 sm:text-[15px]">
                {pillar.description}
              </p>

              <a
                href={pillar.href}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-full border border-white px-6 text-sm font-medium text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white hover:text-[#121212] hover:shadow-md"
              >
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
