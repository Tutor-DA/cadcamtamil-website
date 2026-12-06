/**
 * Course groups, the same as the mobile app (constants/courses.ts).
 * A playlist goes into the FIRST group whose `match` fits its title; anything else goes to "more".
 * Keep this list in step with the app. nameTa/subtitleTa: Tamil (technical terms stay in English).
 */
export const CATEGORIES = [
  { key: 'challenge', name: 'Weekly CAD Challenge', subtitle: 'Practice drawings with solutions', nameTa: 'வாராந்திர CAD Challenge', subtitleTa: 'தீர்வுகளுடன் பயிற்சி drawings', software: false, match: /challenge|\bwcc\b|competition/i },
  { key: 'shorts', name: 'Quick Tips (Shorts)', subtitle: 'One-minute CAD, CAM and CNC tips', nameTa: 'விரைவுக் குறிப்புகள் (Shorts)', subtitleTa: 'ஒரு நிமிட CAD, CAM, CNC tips', software: false, match: /shorts|quick tips/i },
  { key: 'careers', name: 'Jobs & Interviews', subtitle: 'Interview questions, job news, careers', nameTa: 'வேலை & நேர்காணல்', subtitleTa: 'நேர்காணல் கேள்விகள், வேலைச் செய்திகள், career வழிகாட்டல்', software: false, match: /interview|வேலை|\bjobs?\b|career/i },
  { key: 'news', name: 'News, Webinars & Resources', subtitle: 'Technology news, webinars, free resources', nameTa: 'செய்திகள், Webinars & Resources', subtitleTa: 'தொழில்நுட்பச் செய்திகள், webinars, இலவச resources', software: false, match: /news|webinar|lecture|resources/i },
  { key: 'autocad', name: 'AutoCAD', subtitle: '2D, isometric, 3D and productivity', nameTa: 'AutoCAD', subtitleTa: '2D, isometric, 3D மற்றும் productivity', software: true, match: /autocad/i },
  { key: 'solidworks', name: 'SolidWorks', subtitle: 'Modelling, sheet metal, simulation, CSWA', nameTa: 'SolidWorks', subtitleTa: 'Modelling, sheet metal, simulation, CSWA', software: true, match: /solidwork|cswa/i },
  { key: 'creo', name: 'PTC Creo', subtitle: '3D modelling, assembly, sheet metal, live classes', nameTa: 'PTC Creo', subtitleTa: '3D modelling, assembly, sheet metal, live வகுப்புகள்', software: true, match: /creo/i },
  { key: 'nx', name: 'Siemens NX', subtitle: 'NX 1926, NX 11, plastic mould design', nameTa: 'Siemens NX', subtitleTa: 'NX 1926, NX 11, plastic mould design', software: true, match: /\bnx\b|siemens/i },
  { key: 'catia', name: 'CATIA V5', subtitle: 'Part design for beginners', nameTa: 'CATIA V5', subtitleTa: 'தொடக்க நிலையினருக்கான Part design', software: true, match: /catia/i },
  { key: 'fusion', name: 'Fusion 360 & Onshape', subtitle: 'Cloud CAD tools', nameTa: 'Fusion 360 & Onshape', subtitleTa: 'Cloud CAD tools', software: true, match: /fusion|onshape|onshap/i },
  { key: 'gdt', name: 'GD&T', subtitle: 'Geometric dimensioning and tolerancing', nameTa: 'GD&T', subtitleTa: 'Geometric Dimensioning and Tolerancing', software: true, match: /gd\s?&\s?t|geometric dimension/i },
  { key: 'drawing', name: 'Engineering Drawing', subtitle: 'Engineering, production and machine drawing', nameTa: 'Engineering Drawing', subtitleTa: 'Engineering, production மற்றும் machine drawing', software: true, match: /drawing|me\s?3381/i },
  { key: 'cam', name: 'CNC & CAM', subtitle: 'CNC programming and machining', nameTa: 'CNC & CAM', subtitleTa: 'CNC programming மற்றும் machining', software: true, match: /cnc|mastercam/i },
  { key: 'ansys', name: 'Ansys & FEA', subtitle: 'Analysis, FEA and reverse engineering', nameTa: 'Ansys & FEA', subtitleTa: 'Analysis, FEA மற்றும் reverse engineering', software: true, match: /ansys|\bfea\b|reverse engineering/i },
  { key: 'print3d', name: '3D Printing', subtitle: 'Additive manufacturing', nameTa: '3D Printing', subtitleTa: 'Additive manufacturing', software: false, match: /3d print|additive/i },
  { key: 'more', name: 'More videos', subtitle: 'Promos, talks, motivation and more', nameTa: 'மேலும் வீடியோக்கள்', subtitleTa: 'Promos, உரைகள், ஊக்கம் மற்றும் பல', software: false, match: null },
];

export const CHANNELS = [
  { lang: 'ta', id: 'UC0qH2IIy-PmvFVF-iCoh5lA', name: 'Cad Cam Tamil', handle: '@CadCamTamil', label: 'Tamil', url: 'https://www.youtube.com/@CadCamTamil' },
  { lang: 'en', id: 'UCOpWKwZHgsMfk3BVKfno3hg', name: 'Cad Cam Engg', handle: '@CadCamEngg', label: 'English', url: 'https://www.youtube.com/@CadCamEngg' },
];

export function categoryOf(title) {
  return CATEGORIES.find((c) => c.match?.test(title))?.key ?? 'more';
}

/** "AutoCAD 2D Complete Course in Tamil | Beginner to Advanced" -> "AutoCAD 2D Complete Course". */
export function shortTitle(title) {
  const parts = title.split('|').map((p) => p.replace(/\s+in Tamil\b/i, '').trim()).filter(Boolean);
  if (!parts.length) return title;
  return parts[0].length < 18 && parts[1] ? `${parts[0]} · ${parts[1]}` : parts[0];
}
