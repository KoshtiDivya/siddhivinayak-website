import { ASSETS } from '../data/assets';
import { MAINTENANCE_STEPS } from '../data/siteData';

export default function MaintenanceSection() {
  return (
    <section
      id="maintenance"
      className="relative w-full overflow-hidden bg-[#1d6e6a] py-12 text-white lg:py-16"
    >
      <img
        src={ASSETS.maintenanceBg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-[0.08]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          data-aos="fade-up"
          className="text-center text-2xl font-extrabold tracking-wide text-white sm:text-3xl lg:text-4xl"
        >
          MAINTENANCE PRODUCTS
        </h2>

        <div className="relative mt-10">
          {/* Horizontal connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-12 hidden h-px bg-white/75 sm:top-14 lg:block"
          />

          <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-4">
            {MAINTENANCE_STEPS.map((step, index) => (
              <div
                key={step.id}
                data-aos="zoom-in"
                data-aos-delay={index * 90}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex size-24 items-center justify-center rounded-full bg-white shadow-md transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:shadow-xl group-hover:ring-4 group-hover:ring-white/30 sm:size-28">
                  <img
                    src={step.icon}
                    alt=""
                    aria-hidden="true"
                    className="size-11 object-contain transition-transform duration-300 ease-out group-hover:scale-110 sm:size-12"
                  />
                </div>
                <p className="mt-4 text-sm font-bold tracking-wide text-white transition-colors duration-300 group-hover:text-[#b4f2ee] sm:text-base lg:text-lg">
                  {step.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-6xl text-center text-sm font-semibold leading-relaxed text-white/95 sm:text-[12px]">
          In the maintenance process of capital goods, time is one of the most important factors. It
          is therefore all the more important to select the right chemical agent. For example,
          selecting an efficient cleaner from Bonderite can save up to 20% time when steaming down
          chassis before disassembling components. In assembly, you must be able to rely on proven
          products that are designed for a wide range of applications.
        </p>
      </div>
    </section>
  );
}
