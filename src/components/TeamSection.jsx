import { TEAM_MEMBERS } from '../data/siteData';

export default function TeamSection() {
  return (
    <section id="team" className="w-full bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up" className="text-center">
          <p className="text-base font-extrabold tracking-wide text-[#121212] sm:text-lg">
            OUR TEAM
          </p>
          <h2 className="mt-1 text-2xl font-extrabold leading-tight text-[#1d6e6a] sm:text-3xl lg:text-4xl">
            CONTACT OUR EXPERTS!
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, index) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={index * 90}
              className="group flex flex-col overflow-hidden rounded-[5px] bg-white shadow-[0px_0px_3px_0px_rgba(0,0,0,0.19)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="h-[240px] w-full overflow-hidden bg-[#f8f8f8] sm:h-[260px]">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="size-full rounded-t-[5px] object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col items-center px-5 py-5 text-center">
                <h3 className="text-base font-extrabold leading-snug text-[#1d6e6a] transition-colors duration-300 group-hover:text-[#155552] sm:text-lg">
                  {member.name}
                </h3>
                <p className="mt-2 text-xs font-normal leading-relaxed text-black sm:text-sm">
                  {member.roleDescription}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
