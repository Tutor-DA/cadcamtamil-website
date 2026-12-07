/** Everything brand-related in one place. Client-supplied values marked TODO are placeholders. */
export const SITE = {
  name: 'Cad Cam Tamil',
  url: 'https://www.cadcamtamil.in',
  tagline: 'A revolution in engineering',
  taglineTa: 'பொறியியலில் ஒரு புரட்சி',
  // Not shown at present (client, 6 Dec 2026: no suitable English wording yet). Kept for later.
  slogan: 'தமிழ் மொழியில் கற்போம், பொறியியலில் ஒரு புரட்சி செய்வோம்',
  sloganEn: "Let's learn in Tamil and bring a revolution in engineering",
  description:
    'Free CAD, CAM and CAE video courses in Tamil and English: AutoCAD, SolidWorks, PTC Creo, Siemens NX, CATIA, GD&T, CNC and more. Get certified with Cad Cam Tamil.',
  descriptionTa:
    'தமிழிலும் ஆங்கிலத்திலும் இலவச CAD, CAM, CAE வீடியோ பாடநெறிகள்: AutoCAD, SolidWorks, PTC Creo, Siemens NX, CATIA, GD&T, CNC மற்றும் பல. Cad Cam Tamil-இல் சான்றிதழ் பெறுங்கள்.',
  // From the current site's About page. Confirm with the client before launch.
  email: 'support@cadcamtamil.in', // client, 6 Dec 2026
  phone: '+91 94445 22210',
  whatsapp: '919444522210', // TODO confirm this is the WhatsApp number to publish
  udyam: 'UDYAM-TN-28-0021478',
  // From sri.cadcamtamil.in (founder's own profile site) and the old About page. Co-founder bio: ask the client for more.
  founders: [
    {
      name: 'M. Sridhar',
      role: 'Founder',
      roleTa: 'நிறுவனர்',
      photo: '/img/team/sridhar.webp',
      qual: 'M.E. (CAD/CAM Engineering)',
      headline: 'Mechanical Engineering Instructor · CAD/CAM, CNC & advanced manufacturing',
      headlineTa: 'Mechanical Engineering Instructor · CAD/CAM, CNC மற்றும் advanced manufacturing',
      bio: '', // removed at the founder's request, 6 Dec 2026
      bioTa: '',
      highlights: [
        'SOLIDWORKS Professional (CSWP) and Sheet Metal Professional (CSWP-SMTL)',
        'Autodesk Certified Professional: AutoCAD',
        'PTC Creo certified, Pro/ENGINEER instructor',
        'Autodesk Fusion CAM',
      ],
      link: 'https://sri.cadcamtamil.in/',
    },
    {
      name: 'Dr. T. Prabaharan', // "Dr." added at the client's request, Dec 2026
      role: 'Co-founder',
      roleTa: 'இணை நிறுவனர்',
      photo: '/img/team/prabaharan.webp',
      qual: 'M.E. (CAD/CAM Engineering)',
      headline: 'Engineering educator and researcher',
      headlineTa: 'பொறியியல் கல்வியாளர் மற்றும் ஆராய்ச்சியாளர்',
      // Intro and quote supplied by the client, Dec 2026. Tamil: our translation, for the client to check.
      intro: 'Dr. T. Prabaharan is a passionate engineering educator and researcher who believes that knowledge grows when shared. His mission is to make engineering education simple, practical, and accessible to all.',
      introTa: 'Dr. T. பிரபாகரன் ஆர்வமிக்க பொறியியல் கல்வியாளர் மற்றும் ஆராய்ச்சியாளர். பகிர்ந்தால்தான் அறிவு வளரும் என்பது அவரது நம்பிக்கை. பொறியியல் கல்வியை எளிமையாகவும், நடைமுறைக்கு ஏற்றதாகவும், அனைவருக்கும் கிடைப்பதாகவும் ஆக்குவதே அவரது இலக்கு.',
      quote: 'Engineering Knowledge for Everyone, Beyond Language and Boundaries.',
      quoteTa: 'மொழி, எல்லைகளைக் கடந்து அனைவருக்கும் பொறியியல் அறிவு.',
      // His own intro above replaces the earlier placeholder bio (client, 7 Dec 2026).
      bio: '',
      bioTa: '',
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
