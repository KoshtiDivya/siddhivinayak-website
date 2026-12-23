import { ASSETS } from '../data/assets';

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div data-aos="fade-right" className="lg:col-span-4">
            <div className="group overflow-hidden rounded-xl shadow-sm transition-shadow duration-300 hover:shadow-lg">
              <img
                src={ASSETS.welcomeImg}
                alt="Shiddhivinayak Enterprise team collaborating"
                loading="lazy"
                decoding="async"
                className="h-[300px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-[380px] lg:h-[480px]"
              />
            </div>
          </div>

          <div data-aos="fade-left" className="lg:col-span-8">
            <p className="text-sm font-bold tracking-wide text-black sm:text-base">
              WELCOME TO
            </p>
            <h2 className="mt-1 text-2xl font-extrabold leading-tight text-[#1d6e6a] sm:text-3xl lg:text-4xl">
              SHIDDHIVINAYK ENTERPRISE
            </h2>

            <div className="mt-4 space-y-3.5 text-sm font-medium leading-relaxed text-black sm:text-[12px] lg:text-base">
              <p>
                <strong className="font-bold text-[#1d6e6a]">Shiddhivinayak&nbsp;Enterprise</strong>{' '}
                serves as a trusted distributor and solutions provider, combining advanced
                technological offerings from industry leaders with decades of expertise in process
                and application technologies. We align with emerging market trends, delivering
                innovative solutions to businesses for over&nbsp;
                <strong className="font-bold">10 years.</strong> Evolving from a family-run
                enterprise to a global presence, we are proud to have earned the trust of leading
                chemical companies like BASF, DuPont, Dow, Henkel, and Huntsman. Our commitment to
                quality and innovation defines our solutions and services.
              </p>

              <p>
                <strong className="font-bold text-[#1d6e6a]">Shiddhivinayak&nbsp;Enterprise</strong>{' '}
                offers specialized solutions for industries such as automotive engineering,
                construction, plastics, electrical, aerospace, marine, container and cabinet
                manufacturing, wind energy, packaging, and hygiene and material protection for
                textiles and plastics.
              </p>

              <p>
                Our Swiss portfolio includes a wide range of products such as adhesives, sealants,
                composite materials, resins, electronic casting and encapsulation, lubricant
                additives, packaging and labeling adhesives, as well as additives for hygiene and
                material protection.
              </p>
            </div>

            <a
              href="#services"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#010101] px-7 text-sm font-bold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#1d6e6a] hover:shadow-lg"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
