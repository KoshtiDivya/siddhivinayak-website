import { STATS } from '../data/siteData';

export default function StatsSection() {
  return (
    <section
      aria-label="Company milestones"
      className="relative z-10 -mb-12 w-full px-4 sm:px-6 lg:-mb-16 lg:px-8"
    >
      <div
        data-aos="zoom-in"
        className="mx-auto max-w-7xl rounded-[6px] bg-[#1d6e6a] px-6 py-7 shadow-lg sm:px-10 lg:py-9"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.id} className="group flex flex-col items-center text-center text-white">
              <div className="flex size-16 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-hover:shadow-lg sm:size-[72px]">
                <img
                  src={stat.icon}
                  alt=""
                  aria-hidden="true"
                  className="size-8 object-contain transition-transform duration-300 ease-out group-hover:scale-105 sm:size-9"
                />
              </div>
              <p className="mt-2.5 text-2xl font-extrabold leading-none transition-transform duration-300 ease-out group-hover:scale-105 sm:text-3xl lg:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold tracking-wide sm:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
