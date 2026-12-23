import { ASSETS } from '../data/assets';
import { FOOTER_COLUMNS } from '../data/siteData';

const CONTACT_ITEMS = [
  {
    id: 'office',
    title: 'HEAD OFFICE',
    value:
      '30-32,Sanyam Complex,Near Punitnagar Railway Crossing, Jashodanagar,Vatva Ahmedabad-382445',
    icon: ASSETS.footerLocation,
  },
  {
    id: 'phone',
    title: 'CONTACT NO',
    value: '+91 98245 48916',
    href: 'tel:+919824548916',
    icon: ASSETS.footerPhone,
  },
  {
    id: 'fax',
    title: 'FAX',
    value: '+91 76009 99933',
    icon: ASSETS.footerFax,
  },
  {
    id: 'email',
    title: 'EMAIL',
    value: 'info@siddhivinayakind80.com',
    href: 'mailto:info@siddhivinayakind80.com',
    icon: ASSETS.footerEmail,
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#121212] text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 lg:px-8">
        <div data-aos="fade-up" className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold tracking-wide text-white sm:text-[15px]">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-block text-sm font-medium text-white/90 transition-all duration-200 ease-out hover:translate-x-1 hover:text-[#7ae0da]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Us Column */}
          <div>
            <h3 className="text-sm font-bold tracking-wide text-white sm:text-[15px]">
              CONTACT US
            </h3>
            <ul className="mt-4 space-y-4">
              {CONTACT_ITEMS.map((item) => (
                <li key={item.id} className="group flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#1d6e6a] transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#248681]">
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      className="size-3.5 object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wide text-white">{item.title}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 block text-xs font-medium leading-snug text-white/90 transition-colors duration-200 hover:text-[#7ae0da]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-xs font-medium leading-snug text-white/90">
                        {item.value}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Social Bar */}
      <div className="border-t border-white/25">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-white/95 sm:text-sm">
            2025©Shiddhivinayak Enterprise. | Imprint | Privacy Policy | Disclaimer | Terms and
            Conditions | Sitemap
          </p>

          <div className="flex items-center gap-5">
            {ASSETS.socialFooter.map((item) => (
              <a
                key={item.label}
                href="#home"
                aria-label={item.label}
                className="inline-flex items-center justify-center transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-110 hover:opacity-85"
              >
                <img
                  src={item.icon}
                  alt={item.label}
                  className="size-3.5 object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
