import { DIVISIONS } from '../data/siteData';

export default function DivisionsSection() {
  return (
    <section id="divisions" aria-label="Our Divisions" className="w-full bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {DIVISIONS.map((division, index) => (
            <article
              key={division.id}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 80}
              className="group flex flex-col overflow-hidden rounded-[10px] bg-[#f8f8f8] shadow-xs transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="relative h-[210px] w-full sm:h-[230px] lg:h-[240px]">
                <div className="size-full overflow-hidden rounded-t-[10px]">
                  <img
                    src={division.image}
                    alt={division.title}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute -bottom-7 left-1/2 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-[#1d6e6a] shadow-md transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#155552] group-hover:shadow-lg">
                  <img
                    src={division.icon}
                    alt=""
                    aria-hidden="true"
                    className="size-6 object-contain transition-transform duration-300 ease-out group-hover:scale-110"
                  />
                </div>
              </div>

              <div className="flex flex-1 items-center justify-center px-4 pb-6 pt-10 text-center">
                <h3 className="text-sm font-bold leading-snug text-black transition-colors duration-300 group-hover:text-[#1d6e6a] sm:text-[15px]">
                  {division.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
