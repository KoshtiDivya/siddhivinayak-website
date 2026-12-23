import { useState } from 'react';
import { ASSETS } from '../data/assets';

const INITIAL_FORM = {
  region: '',
  industry: '',
  company: '',
  title: '',
  firstName: '',
  lastName: '',
  city: '',
  zip: '',
  phone: '',
  email: '',
  message: '',
  agreed: false,
};

const REGIONS = ['India', 'Europe', 'North America', 'Middle East', 'Asia Pacific'];
const INDUSTRIES = [
  'Dyestuff & Pigments',
  'Automotive Engineering',
  'Pharmaceuticals',
  'Water Purification',
  'Construction & Plastics',
  'Electrical & Aerospace',
];

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setSubmitted(false);
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  const inputClass =
    'h-11 w-full rounded-[6px] border border-[#d2d6e7] bg-white px-3.5 text-sm font-medium text-[#121212] placeholder:text-[#121212] transition-all duration-200 ease-out hover:border-[#1d6e6a]/60 focus:border-[#1d6e6a] focus:outline-none focus:ring-2 focus:ring-[#1d6e6a]/20 sm:text-[15px]';

  return (
    <section id="contact" className="w-full bg-[#f8f8f8] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Info Column */}
          <div data-aos="fade-right" className="lg:col-span-5">
            <p className="text-base font-semibold tracking-wide text-black sm:text-lg">
              GET IN TOUCH
            </p>
            <h2 className="mt-1 text-2xl font-extrabold leading-tight text-[#1d6e6a] sm:text-3xl lg:text-4xl">
              SEND US MESSAGE
            </h2>

            <p className="mt-3 max-w-lg text-sm font-medium leading-relaxed text-black sm:text-[15px]">
              Please complete all fields marked with&nbsp;*&nbsp;so that we can get back to you as
              soon as possible.
            </p>

            <div className="group mt-7 flex items-center gap-4 sm:gap-5">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#1d6e6a] shadow-md transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#155552] group-hover:shadow-lg sm:size-16">
                <img
                  src={ASSETS.contactCallIcon}
                  alt=""
                  aria-hidden="true"
                  className="size-6 object-contain"
                />
              </div>

              <div>
                <p className="text-xs font-bold text-black sm:text-sm">
                  If you Have Any Questions Call Us On
                </p>
                <a
                  href="tel:+919824548916"
                  className="mt-0.5 block text-xl font-extrabold leading-tight text-[#1d6e6a] transition-colors duration-300 hover:text-[#155552] sm:text-xl md:text-3xl"
                >
                  +91 98 24 548916
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div data-aos="fade-left" className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative">
                  <select
                    name="region"
                    aria-label="Select Region/Land"
                    required
                    value={formData.region}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    <option value="">Select Region/Land *</option>
                    {REGIONS.map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                  <img
                    src={ASSETS.downArrow}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 object-contain"
                  />
                </div>

                <div className="relative">
                  <select
                    name="industry"
                    aria-label="Please Select your Industry"
                    required
                    value={formData.industry}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    <option value="">Please Select your Industry *</option>
                    {INDUSTRIES.map((industry) => (
                      <option key={industry} value={industry}>
                        {industry}
                      </option>
                    ))}
                  </select>
                  <img
                    src={ASSETS.downArrow}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 object-contain"
                  />
                </div>

                <input
                  type="text"
                  name="company"
                  aria-label="Company"
                  placeholder="Company"
                  value={formData.company}
                  onChange={handleChange}
                  className={inputClass}
                />

                <input
                  type="text"
                  name="title"
                  aria-label="Title"
                  placeholder="Title"
                  value={formData.title}
                  onChange={handleChange}
                  className={inputClass}
                />

                <input
                  type="text"
                  name="firstName"
                  aria-label="First Name"
                  placeholder="First Name *"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className={inputClass}
                />

                <input
                  type="text"
                  name="lastName"
                  aria-label="Last Name"
                  placeholder="Last Name *"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className={inputClass}
                />

                <input
                  type="text"
                  name="city"
                  aria-label="City"
                  placeholder="City *"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className={inputClass}
                />

                <input
                  type="text"
                  name="zip"
                  aria-label="ZIP"
                  placeholder="ZIP *"
                  required
                  value={formData.zip}
                  onChange={handleChange}
                  className={inputClass}
                />

                <input
                  type="tel"
                  name="phone"
                  aria-label="Phone"
                  placeholder="Phone *"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                />

                <input
                  type="email"
                  name="email"
                  aria-label="Email"
                  placeholder="Email *"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <textarea
                  name="message"
                  aria-label="Message"
                  placeholder="Message *"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="min-h-[128px] w-full rounded-[6px] border border-[#d2d6e7] bg-white p-3.5 text-sm font-medium text-[#121212] placeholder:text-[#121212] transition-all duration-200 ease-out hover:border-[#1d6e6a]/60 focus:border-[#1d6e6a] focus:outline-none focus:ring-2 focus:ring-[#1d6e6a]/20 sm:text-[15px]"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-xs font-medium leading-relaxed text-[#121212] sm:text-sm">
                <input
                  type="checkbox"
                  name="agreed"
                  checked={formData.agreed}
                  onChange={handleChange}
                  className="mt-0.5 size-5 shrink-0 cursor-pointer appearance-none rounded-full border border-[#d2d6e7] bg-white checked:border-[#1d6e6a] checked:bg-[#1d6e6a] focus:outline-none focus:ring-2 focus:ring-[#1d6e6a]/30"
                />
                <span>
                  Commonly used in aircraft manufacturing due to their ability to form strong bonds
                  with composite materials, metals, and plastics. They also offer resistance to
                  extreme temperature conditions.
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#121212] px-7 text-sm font-medium text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#1d6e6a] hover:shadow-lg sm:text-[15px]"
                >
                  Send Message
                </button>

                {submitted && (
                  <p
                    role="status"
                    className="rounded-md border border-[#1d6e6a]/30 bg-[#1d6e6a]/10 px-4 py-2 text-sm font-semibold text-[#1d6e6a]"
                  >
                    Thank you! Your inquiry has been received. Our team will contact you shortly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
