import { ASSETS } from './assets';

export const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  {
    label: 'COMPANY',
    href: '#about',
    hasDropdown: true,
    children: [
      { label: 'Company Overview', href: '#about' },
      { label: 'Production', href: '#divisions' },
      { label: 'Certificate & Awards', href: '#partners' },
      { label: 'Life@Siddhi Vinayak', href: '#team' },
    ],
  },
  {
    label: 'DIVISION',
    href: '#divisions',
    hasDropdown: true,
    children: [
      { label: 'Dyestuff Division', href: '#divisions' },
      { label: 'Sulphur & Bulk Chemical Division', href: '#divisions' },
      { label: 'Water Purification Division', href: '#divisions' },
      { label: 'Chlor Alkali Division', href: '#divisions' },
      { label: 'Pharma Division', href: '#divisions' },
      { label: 'Dye Intermediate Division', href: '#divisions' },
    ],
  },
  { label: 'VENDOR REGISTRATION', href: '#contact' },
  { label: 'SHE POLICY', href: '#maintenance' },
  { label: 'GALLERY', href: '#services' },
  { label: 'CAREER', href: '#team' },
  { label: 'CONTACT', href: '#contact' },
];

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: ASSETS.heroMain,
    alt: 'Vibrant industrial chemical pigments and polymer pellets',
    badge: 'QUALITY BEYOND EXPECTATION',
    title: 'Trusted Industrial Chemical & Specialty Solutions Partner',
    subtitle:
      'Delivering high-performance dyestuffs, intermediates, adhesives, and industrial solutions with over a decade of expertise.',
    ctaLabel: 'Explore Divisions',
    ctaHref: '#divisions',
  },
  {
    id: 'slide-2',
    image: ASSETS.serviceLab,
    alt: 'Laboratory testing and analytical research facility',
    badge: 'COMPETENCE CENTER',
    title: 'Application-Technical Laboratories & Quality Testing',
    subtitle:
      'Combining analytical investigations and first-class technical expertise for adhesives, textiles, and specialty formulations.',
    ctaLabel: 'Our Services',
    ctaHref: '#services',
  },

  {
    id: 'slide-3',
    image: ASSETS.serviceTraining,
    alt: 'Technical specialists collaborating on industrial solutions',
    badge: 'PARTNERSHIP & SUPPORT',
    title: 'Dedicated Technical Training & Customized Formulations',
    subtitle:
      'Connecting leading global chemical brands with customized formulation, decanting, and responsive field support.',
    ctaLabel: 'Contact Experts',
    ctaHref: '#contact',
  },
];

export const FEATURE_PILLARS = [
  {
    id: 'industry',
    title: 'YOUR INDUSTRY',
    description:
      'We know the specific requirements and processes of your industry. After all, we not only sell products, but also application technical solutions that will bring you innovation.',
    bgImage: ASSETS.featureBgIndustry,
    icon: ASSETS.featureIconIndustry,
    overlayClass: 'bg-[#1d6e6ad9]',
    href: '#divisions',
  },
  {
    id: 'solutions',
    title: 'OUR SOLUTIONS',
    description:
      'Here you will find the technologies of the leading brand manufacturers – from adhesives, electrical potting compounds, composite and tooling material to additives, pigments and dyes for the coatings,...',
    bgImage: ASSETS.featureBgSolutions,
    icon: ASSETS.featureIconSolutions,
    overlayClass: 'bg-[#000000d9]',
    href: '#specifications',
  },
  {
    id: 'services',
    title: 'OUR SERVICES',
    description:
      'As a competence center, we combine many years of experience with raw materials and in-depth application knowledge in order to best support you with our individualized services for your formulations or',
    bgImage: ASSETS.featureBgServices,
    icon: ASSETS.featureIconServices,
    overlayClass: 'bg-[#1d6e6ad9]',
    href: '#services',
  },
];

export const DIVISIONS = [
  {
    id: 'dyestuff-1',
    title: 'DYESTUFF DIVISION',
    image: ASSETS.divisionDyestuff,
    icon: ASSETS.wand1,
  },
  {
    id: 'sulphur',
    title: 'SULPHUR & BULK CHEMICAL DIVISION',
    image: ASSETS.divisionSulphur,
    icon: ASSETS.wand2,
  },
  {
    id: 'water-1',
    title: 'WATER PURIFICATION DIVISION',
    image: ASSETS.divisionWater,
    icon: ASSETS.wand3,
  },
  {
    id: 'water-2',
    title: 'WATER PURIFICATION DIVISION',
    image: ASSETS.divisionWater,
    icon: ASSETS.wand3,
  },
  {
    id: 'chlor-alkali',
    title: 'CHLOR ALKALI DIVISION',
    image: ASSETS.divisionChlor,
    icon: ASSETS.wand4,
  },
  {
    id: 'pharma',
    title: 'PHARMA DIVISION',
    image: ASSETS.divisionPharma,
    icon: ASSETS.wand5,
  },
  {
    id: 'dye-intermediate',
    title: 'DYE INTERMEDIATE DIVISION',
    image: ASSETS.divisionDyeInt,
    icon: ASSETS.wand6,
  },
  {
    id: 'dyestuff-2',
    title: 'DYESTUFF DIVISION',
    image: ASSETS.divisionDyestuff,
    icon: ASSETS.wand1,
  },
];

export const STATS = [
  {
    id: 'expertise',
    value: '5+',
    label: 'YEARS OF EXPERTISE',
    icon: ASSETS.statClient,
  },
  {
    id: 'branches',
    value: '10+',
    label: 'GLOBAL BRANCHES',
    icon: ASSETS.statMap,
  },
  {
    id: 'customers',
    value: '5,000+',
    label: 'CUSTOMERS',
    icon: ASSETS.statCustomer,
  },
];

export const SERVICES = [
  {
    id: 'laboratories',
    title: 'LABORATORIES',
    description:
      'In our laboratories, we combine application-technical tests and analytical investigations with first-class technical expertise. For the testing of adhesives, textil...',
    image: ASSETS.serviceLab,
    icon: ASSETS.iconMicroscope,
    imagePositionClass: 'object-cover',
  },
  {
    id: 'training',
    title: 'TECHNICAL TRAINING',
    description:
      'As an interface between the chemical industry and the processing industry, we feel responsible for sharing our product and practical knowledge with users.....',
    image: ASSETS.serviceTraining,
    icon: ASSETS.iconTeacher,
    imagePositionClass: 'object-cover object-top',
  },
  {
    id: 'decanting',
    title: 'DECANTING & CUSTOMIZING',
    description:
      'More convenience, flexibility and cost-effectiveness when dosing specialty chemicals. We make this possible with our customized refill service. On....',
    image: ASSETS.serviceDecanting,
    icon: ASSETS.iconWrench,
    imagePositionClass: 'object-cover',
  },
  {
    id: 'formulating',
    title: 'MIXING & FORMULATING',
    description:
      'Tailored chemical blending and formulation support designed around your exact viscosity, curing profile, and industrial compliance requirements.....',
    image: ASSETS.divisionDyeInt,
    icon: ASSETS.iconMicroscope,
    imagePositionClass: 'object-cover',
  },
];

export const MAINTENANCE_STEPS = [
  {
    id: 'cleaning',
    label: 'CLEANING',
    icon: ASSETS.iconCleaning,
    iconSizeClass: 'size-12 md:size-14',
  },
  {
    id: 'dismantling',
    label: 'DISMANTLING',
    icon: ASSETS.iconDismantling,
    iconSizeClass: 'size-14 md:size-[70px]',
  },
  {
    id: 'reconditioning',
    label: 'RECONDITIONING',
    icon: ASSETS.iconReconditioning,
    iconSizeClass: 'size-12 md:size-14',
  },
  {
    id: 'assembly',
    label: 'ASSEMBLY',
    icon: ASSETS.iconAssembly,
    iconSizeClass: 'size-14 md:size-[70px]',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'expert-1',
    name: 'GUNDERAO MANURKAR',
    roleDescription:
      'My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.',
    image: ASSETS.teamPortrait,
  },
  {
    id: 'expert-2',
    name: 'GUNDERAO MANURKAR',
    roleDescription:
      'My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.',
    image: ASSETS.teamPortrait,
  },
  {
    id: 'expert-3',
    name: 'GUNDERAO MANURKAR',
    roleDescription:
      'My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.',
    image: ASSETS.teamPortrait,
  },
  {
    id: 'expert-4',
    name: 'GUNDERAO MANURKAR',
    roleDescription:
      'My name is Gunderao Manurkar and I am your contact for electro potting compounds | adhesives | composites & tooling materials.',
    image: ASSETS.teamPortrait,
  },
];

export const CHEMICAL_SPECS = [
  {
    id: 'spec-1',
    title: 'VINYL SULPHONE ESTER (ACETANILIDE PARABASE)',
    formula: 'Chemical Formula: C10H11NO4S',
    description:
      'Vinyl Sulphone Ester, also known as Acetanilide Parabase, is a key intermediate in the production of reactive dyes.',
    synonyms: '1-AMINO-PHENYL-4, BETA HYDROXY ETHYL, SULPHONE SULPHATE ESTER',
    molecularWeight: '281',
    appearance: 'WHITE TO GREY COLOURED (DRY MATERIAL)',
    image: ASSETS.chemStructure1,
    imageRight: false,
  },
  {
    id: 'spec-2',
    title: 'VINYL SULPHONE ESTER (ACETANILIDE PARABASE)',
    formula: 'Chemical Formula: C9H11NO3S',
    description:
      'This compound is commonly used in the textile industry to produce dyes that exhibit bright colors, durability, and superior fastness properties.',
    synonyms: '1-AMINO-PHENYL-4, BETA HYDROXY ETHYL, SULPHONE SULPHATE ESTER',
    molecularWeight: '281',
    appearance: 'WHITE TO GREY COLOURED (DRY MATERIAL)',
    image: ASSETS.chemStructure2,
    imageRight: true,
  },
  {
    id: 'spec-3',
    title: 'VINYL SULPHONE ESTER (ACETANILIDE PARABASE)',
    formula: 'Chemical Formula: C10H11NO4S',
    description:
      'Vinyl Sulphone Ester, also known as Acetanilide Parabase, is a key intermediate in the production of reactive dyes.',
    synonyms: '1-AMINO-PHENYL-4, BETA HYDROXY ETHYL, SULPHONE SULPHATE ESTER',
    molecularWeight: '281',
    appearance: 'WHITE TO GREY COLOURED (DRY MATERIAL)',
    image: ASSETS.chemStructure2,
    imageRight: false,
  },
];

export const PARTNER_LOGOS = [
  { id: 'partner-1', name: 'BASF', image: ASSETS.partners[0] },
  { id: 'partner-2', name: 'Dow', image: ASSETS.partners[1] },
  { id: 'partner-3', name: 'DuPont', image: ASSETS.partners[2] },
  { id: 'partner-4', name: 'Merck', image: ASSETS.partners[3] },
  { id: 'partner-5', name: 'Henkel', image: ASSETS.partners[4] },
  { id: 'partner-6', name: 'Huntsman', image: ASSETS.partners[5] },
  { id: 'partner-7', name: 'Porcher Industries', image: ASSETS.partners[6] },
  { id: 'partner-8', name: 'SONGWON', image: ASSETS.partners[7] },
];

export const FOOTER_COLUMNS = [
  {
    title: 'USEFUL LINKS',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Comapny', href: '#about' },
      { label: 'Division', href: '#divisions' },
      { label: 'Vendor Registration', href: '#contact' },
      { label: 'She Policy', href: '#maintenance' },
      { label: 'Gallery', href: '#services' },
      { label: 'Career', href: '#team' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'INDUSTRY',
    links: [
      { label: 'Company Overview', href: '#about' },
      { label: 'Production', href: '#divisions' },
      { label: 'SHE Policy', href: '#maintenance' },
      { label: 'Certificate & Awards', href: '#partners' },
      { label: 'Downloads', href: '#specifications' },
      { label: 'Life@Siddhi Vinayak', href: '#team' },
    ],
  },
  {
    title: 'OUR SOLUTIONS',
    links: [
      { label: 'Company Overview', href: '#about' },
      { label: 'Production', href: '#divisions' },
      { label: 'SHE Policy', href: '#maintenance' },
      { label: 'Certificate & Awards', href: '#partners' },
      { label: 'Downloads', href: '#specifications' },
      { label: 'Life@Siddhi Vinayak', href: '#team' },
    ],
  },
  {
    title: 'OUR SERVICES',
    links: [
      { label: 'laboratoryies', href: '#services' },
      { label: 'Technical Trainning', href: '#services' },
      { label: 'Decanting & Customizing', href: '#services' },
      { label: 'Mixing/Blending & Formulating', href: '#services' },
      { label: 'Adhesive Competence Center', href: '#adhesives' },
    ],
  },
];
