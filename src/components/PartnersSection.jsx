import { PARTNER_LOGOS } from '../data/siteData';

export default function PartnersSection() {
  return (
    <section id="partners" className="w-full bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div data-aos="fade-right" className="lg:col-span-4">
            <p className="text-base font-semibold tracking-wide text-black sm:text-lg">
              PARTNERS
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold leading-tight text-[#1d6e6a] sm:text-3xl lg:text-4xl">
              OUR PARTNERS IN INDIA
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 lg:col-span-8">
            {PARTNER_LOGOS.map((partner, index) => (
              <div
                key={partner.id}
                data-aos="zoom-in"
                data-aos-delay={(index % 4) * 75}
                className="group flex aspect-square items-center justify-center rounded-full border-2 border-[#d2d6e7] bg-white p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#1d6e6a] hover:shadow-lg sm:p-5"
              >
                <img
                  src={partner.image}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[75%] max-w-[75%] object-contain transition-transform duration-300 ease-out group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
