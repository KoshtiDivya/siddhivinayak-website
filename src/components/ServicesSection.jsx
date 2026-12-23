import { useState } from 'react';
import { ASSETS } from '../data/assets';
import { SERVICES } from '../data/siteData';

export default function ServicesSection() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const visibleServices = Array.from({ length: visibleCount }, (_, offset) => {
    const idx = (startIndex + offset) % SERVICES.length;
    return SERVICES[idx];
  });

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % SERVICES.length);
  };

  return (
    <section
      id="services"
      className="w-full bg-[#f8f8f8]/70 pb-14 pt-20 lg:pb-16 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-3">
            <p className="text-sm font-semibold tracking-wide text-black sm:text-base">
              WHAT WE OFFER
            </p>
            <h2 className="mt-1 text-2xl font-extrabold leading-tight text-[#1d6e6a] sm:text-3xl lg:text-4xl">
              OUR SERVICES
            </h2>
          </div>

          <p className="text-sm font-medium leading-relaxed text-black sm:text-[15px] lg:col-span-9 lg:text-base">
            We offer you innovative solutions and the appropriate services around your application:
            With technical advice and training, we support you through know-how transfer in
            production and development. On request, we conduct customer-specific application tests
            in our laboratories and our Adhesive Competence Center. Our refill and formulation
            service enables needs-based quantities and creates more flexibility for your processes.
          </p>
        </div>

        {/* Cards Carousel */}
        <div data-aos="fade-up" data-aos-delay="100" className="relative mt-10">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous service"
            className="absolute -left-2 top-[180px] z-20 size-9 -translate-y-1/2 cursor-pointer rounded-full shadow-md transition-all duration-300 ease-out hover:scale-110 hover:shadow-lg lg:-left-5 lg:size-10"
          >
            <img
              src={ASSETS.serviceArrowLeft}
              alt=""
              aria-hidden="true"
              className="size-full object-contain"
            />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next service"
            className="absolute -right-2 top-[180px] z-20 size-9 -translate-y-1/2 cursor-pointer rounded-full shadow-md transition-all duration-300 ease-out hover:scale-110 hover:shadow-lg lg:-right-5 lg:size-10"
          >
            <span className="block size-full rotate-180 -scale-y-100">
              <img
                src={ASSETS.serviceArrowRight}
                alt=""
                aria-hidden="true"
                className="size-full object-contain"
              />
            </span>
          </button>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-[12px] bg-white shadow-[0px_0px_4px_0px_rgba(0,0,0,0.2)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="relative h-[200px] w-full overflow-hidden rounded-t-[12px] sm:h-[220px]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className={`size-full transition-transform duration-500 ease-out group-hover:scale-105 ${service.imagePositionClass}`}
                  />
                  <div className="absolute -bottom-0 left-3 flex size-14 items-center justify-center bg-[#1d6e6a] shadow-md transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-[#155552] sm:size-16">
                    <img
                      src={service.icon}
                      alt=""
                      aria-hidden="true"
                      className="size-7 object-contain transition-transform duration-300 ease-out group-hover:scale-110"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                  <h3 className="text-lg font-extrabold text-black transition-colors duration-300 group-hover:text-[#1d6e6a] sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm font-medium leading-relaxed text-black/85 sm:text-[15px]">
                    {service.description}
                  </p>

                  <div className="mt-5 border-t border-black/15 pt-3.5">
                    <a
                      href="#contact"
                      aria-label={`Learn more about ${service.title}`}
                      className="inline-flex items-center transition-transform duration-300 ease-out group-hover:translate-x-2"
                    >
                      <img
                        src={ASSETS.rightArrow}
                        alt=""
                        aria-hidden="true"
                        className="size-8 object-contain"
                      />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
