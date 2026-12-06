/** Everything brand-related in one place. Client-supplied values marked TODO are placeholders. */
export const SITE = {
  name: 'Cad Cam Tamil',
  url: 'https://www.cadcamtamil.in',
  tagline: 'A revolution in engineering',
  taglineTa: 'பொறியியலில் ஒரு புரட்சி',
  slogan: 'தமிழ் மொழியில் கற்போம், பொறியியலில் ஒரு புரட்சி செய்வோம்',
  sloganEn: "Let's learn in Tamil and bring a revolution in engineering",
  description:
    'Free CAD, CAM and CAE video courses in Tamil and English: AutoCAD, SolidWorks, PTC Creo, Siemens NX, CATIA, GD&T, CNC and more. Get certified on TutorDA.',
  poweredBy: { name: 'TutorDA', url: 'https://tutorda.org' },
  // From the current site's About page. Confirm with the client before launch.
  email: 'cadcamtamil@hotmail.com',
  phone: '+91 94445 22210',
  whatsapp: '919444522210', // TODO confirm this is the WhatsApp number to publish
  udyam: 'UDYAM-TN-28-0021478',
  // From sri.cadcamtamil.in (founder's own profile site) and the old About page. Co-founder bio: ask the client for more.
  founders: [
    {
      name: 'M. Sridhar',
      role: 'Founder',
      photo: '/img/team/sridhar.webp',
      qual: 'M.E. (CAD/CAM Engineering), Anna University',
      headline: 'Mechanical Engineering Instructor · CAD/CAM, CNC & advanced manufacturing',
      bio: 'More than 15 years in CAD/CAM, CNC machining and engineering education. CNC Workshop Instructor at the University of Doha for Science and Technology (UDST), Qatar, since 2022; earlier Mechanical Trainer at the University of Technology and Applied Sciences, Nizwa, Oman (2016–2022) and Head of Training & Development and PTC Authorised Trainer at DMW CNC Centre, Perundurai.',
      highlights: [
        'SOLIDWORKS Professional (CSWP) and Sheet Metal Professional (CSWP-SMTL)',
        'Autodesk Certified Professional: AutoCAD',
        'PTC Creo certified, Pro/ENGINEER instructor',
        'Autodesk Fusion CAM',
      ],
      link: 'https://sri.cadcamtamil.in/',
    },
    {
      name: 'T. Prabaharan',
      role: 'Co-founder',
      photo: '/img/team/prabaharan.webp',
      qual: 'M.E. (CAD/CAM Engineering)',
      headline: 'CAD/CAM trainer and webinar speaker',
      bio: 'Co-founder of Cad Cam Tamil. Teaches CAD/CAM and GD&T on the channel and leads the Cad Cam Tamil webinars.',
      highlights: [],
      link: '',
    },
  ],
  social: {
    youtubeTa: 'https://www.youtube.com/@CadCamTamil',
    youtubeEn: 'https://www.youtube.com/@CadCamEngg',
    facebook: 'https://www.facebook.com/CadCamTamil/',
    instagram: 'https://www.instagram.com/cadcamtamil/',
    telegram: 'https://t.me/cadcamtamil',
  },
  // New app (org.tutorda.cadcamtamil). Empty until it is live on Google Play.
  playStore: '', // TODO 'https://play.google.com/store/apps/details?id=org.tutorda.cadcamtamil'
  // Set to 'ca-pub-1596495358248004' to show AdSense ads (client's existing account). Empty = no ads.
  adsenseClient: '',
};
