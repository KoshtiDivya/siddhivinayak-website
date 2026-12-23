import { ASSETS } from '../data/assets';
import { CHEMICAL_SPECS } from '../data/siteData';

export default function SpecificationsSection() {
  return (
    <section
      id="specifications"
      aria-label="Chemical technical specifications"
      className="relative w-full overflow-hidden bg-black py-12 text-white lg:py-16"
    >
      <img
        src={ASSETS.specsBg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-[0.07]"
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:space-y-14 lg:px-8">
        {CHEMICAL_SPECS.map((spec, index) => (
          <article
            key={spec.id}
            data-aos="fade-up"
            data-aos-delay={index * 80}
            className="group grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10"
          >
            {/* Molecular Diagram Card */}
            <div
              className={`lg:col-span-4 ${
                spec.imageRight ? 'lg:order-3' : 'lg:order-1'
              }`}
            >
              <div className="h-[200px] w-full overflow-hidden rounded-[7px] bg-white p-3 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-xl sm:h-[230px]">
                <img
                  src={spec.image}
                  alt={`${spec.title} chemical structure`}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>

            {/* Product Summary */}
            <div
              className={`lg:col-span-4 ${
                spec.imageRight ? 'lg:order-1' : 'lg:order-2'
              }`}
            >
              <h3 className="text-xl font-extrabold leading-tight text-white transition-colors duration-300 group-hover:text-[#7ae0da] sm:text-2xl">
                {spec.title}
              </h3>
              <p className="mt-3 text-sm font-medium text-white/95 sm:text-[15px]">
                {spec.formula}
              </p>
              <p className="mt-3 text-sm font-medium leading-relaxed text-white/90 sm:text-[15px]">
                {spec.description}
              </p>
            </div>

            {/* Technical Specification */}
            <div
              className={`lg:col-span-4 ${
                spec.imageRight ? 'lg:order-2' : 'lg:order-3'
              }`}
            >
              <h4 className="text-xl font-extrabold leading-tight text-white sm:text-2xl">
                Technical Specification
              </h4>
              <div className="mt-3 space-y-3 text-sm font-medium leading-relaxed text-white/90 sm:text-[15px]">
                <div>
                  <p className="font-semibold text-white">SYNONYMS</p>
                  <p>{spec.synonyms}</p>
                </div>
                <div>
                  <p className="font-semibold text-white">MOLECULAR WEIGHT</p>
                  <p>{spec.molecularWeight}</p>
                </div>
                <div>
                  <p className="font-semibold text-white">PHYSICAL APPEARANCE</p>
                  <p>{spec.appearance}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
