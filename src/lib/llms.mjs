/**
 * Plain-text summaries for AI answer engines (GEO): /llms.txt (short) and /llms-full.txt (every course and playlist).
 * Facts only, built from the same data as the pages, so they stay current with each daily build.
 */
import { SITE } from '../config.mjs';
import { courses, totals, compact } from './data.mjs';

const U = SITE.url;
const order = (a, b) => Number(b.software) - Number(a.software) || b.videoCount - a.videoCount;
const byLang = (l) => courses.filter((c) => c.lang === l).sort(order);

const FAQ = [
  ['Are the Cad Cam Tamil courses free?', 'Yes. Every video lesson is free on the website, on YouTube and in the Cad Cam Tamil app. Learners enrol on the student portal only when they want the assessment and certificate.'],
  ['What language are the courses in?', 'Tamil (YouTube channel @CadCamTamil) and English (YouTube channel @CadCamEngg). In the Tamil lessons technical terms stay in English.'],
  ['Who are the courses for?', 'ITI, diploma and engineering students (mainly mechanical), and working professionals who want CAD, CAM and CAE skills.'],
  ['How does certification work?', 'Each course has a practice test at the end of every chapter and a timed final exam on the student portal. Scoring 60% in the final unlocks a certificate with a verification code that employers can check online.'],
  ['Which software is taught?', 'AutoCAD, SolidWorks (including CSWA preparation), PTC Creo, Siemens NX, CATIA V5, Fusion 360 and Onshape, GD&T, engineering and machine drawing, CNC programming and CAM, Ansys and FEA, and 3D printing.'],
  ['Who runs Cad Cam Tamil?', `Founder ${SITE.founders[0].name} (${SITE.founders[0].qual}) and co-founder ${SITE.founders[1].name}. The team has offered online and offline CAD/CAM/CAE training, including to international students, for more than 10 years.`],
  ['How do I contact Cad Cam Tamil?', `Email ${SITE.email}, phone ${SITE.phone}, or the contact page ${U}/contact/.`],
];

const head = () => `# ${SITE.name}

> ${SITE.name} (${SITE.taglineTa}, "${SITE.tagline}") teaches CAD, CAM and CAE engineering software in Tamil and English through free video courses, with online assessments and verifiable certificates. ${totals.videos.toLocaleString("en-IN")} free video lessons, ${compact(totals.subscribers)}+ YouTube subscribers.

Key facts:
- Website: ${U} (Tamil by default, English switch on every page)
- Languages: Tamil and English
- Price: all video lessons are free; certificate assessments are taken on the student portal
- Audience: ITI, diploma and engineering students and working professionals
- Founder: ${SITE.founders[0].name}; co-founder: ${SITE.founders[1].name}
- Based in Tamil Nadu, India (Udyam ${SITE.udyam}); teaches learners worldwide
- YouTube: ${SITE.social.youtubeTa} (Tamil), ${SITE.social.youtubeEn} (English)
- Contact: ${SITE.email}, ${SITE.phone}
`;

const courseLine = (c) => `- [${c.name} (${c.langLabel})](${U}/courses/${c.id}/): ${c.subtitle}. ${c.videoCount} free videos${c.certificate ? ', certificate available' : ''}.`;

const faq = () => `## Frequently asked questions\n\n${FAQ.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}\n`;

export function llmsShort() {
  return `${head()}
## Courses in Tamil

${byLang('ta').map(courseLine).join('\n')}

## Courses in English

${byLang('en').map(courseLine).join('\n')}

## Main pages

- [All courses](${U}/courses/): every course in Tamil and English
- [Video library](${U}/videos/): search all ${totals.videos} lessons
- [Get certified](${U}/certification/): how assessments and certificates work
- [Weekly CAD Challenge](${U}/challenge/): a new practice drawing every Monday
- [About](${U}/about/): founders and what we do
- [Contact](${U}/contact/)

${faq()}
## Optional

- [Full course outline](${U}/llms-full.txt): every course with its chapters (playlists)
`;
}

export function llmsFull() {
  const section = (l, label) => byLang(l).map((c) => `### ${c.name} (${label})
URL: ${U}/courses/${c.id}/
${c.subtitle}. ${c.videoCount} free video lessons${c.certificate ? '. Certificate: practice test per chapter, timed final exam, 60% to pass' : ''}.
Chapters:
${c.playlists.map((p) => `- ${p.title} (${p.videos.length} videos)`).join('\n')}`).join('\n\n');
  return `${head()}
## Courses in Tamil

${section('ta', 'Tamil')}

## Courses in English

${section('en', 'English')}

${faq()}`;
}
