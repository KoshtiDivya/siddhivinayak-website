import { ASSETS } from '../data/assets';

export default function AdhesivesSection() {
  return (
    <section id="adhesives" className="w-full bg-white py-8 lg:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div data-aos="fade-right" className="lg:col-span-5">
            <div className="group overflow-hidden rounded-xl shadow-xs transition-shadow duration-300 hover:shadow-lg">
              <img
                src={ASSETS.adhesivesDiagram}
                alt="Industrial adhesives application breakdown"
                loading="lazy"
                decoding="async"
                className="h-[220px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-[270px] lg:h-[300px]"
              />
            </div>
          </div>

          <div data-aos="fade-left" className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold leading-tight text-black sm:text-3xl lg:text-4xl">
              ADHESIVES FOR YOUR
              <br className="hidden sm:block" /> INDUSTRIAL APPLICATION
            </h2>

            <div className="mt-4 space-y-3.5 text-sm font-medium leading-relaxed text-black sm:text-[15px] lg:text-base">
              <p>
                Known for their strong bond and durability, epoxy adhesives are widely used in
                automotive assembly for bonding metal, plastic, and glass parts. They provide high
                shear strength and resistance to vibrations, making them ideal for structural parts.
              </p>
              <p>
                Polyurethane Adhesives: Flexible and impact-resistant, polyurethane adhesives are
                used in automotive body parts, windshield bonding, and interior trim.
              </p>
              <p>
                Acrylic Adhesives: These are used for quick assembly and bonding of automotive
                parts, providing strong and durable bonds.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
